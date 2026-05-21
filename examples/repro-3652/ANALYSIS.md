# Issue #3652 — `tapClientLookup: Index N out of bounds`

Working notes for [#3652](https://github.com/assistant-ui/assistant-ui/issues/3652).

## Reproduction

`examples/repro-3652/app/page.tsx`. Open the page; the bug fires within ~5s.

Stack matches Seluj78's report:

```
Error: tapClientLookup: Index 1 out of bounds (length: 1)
  at Object.get (packages/store/src/tapClientLookup.ts:65)
  at message → template → useAui[aui].get
  at ProxiedAssistantStateProxyHandler.get
  at ThreadMessageComponent.useAuiState[(s) => s.message.role]
  at useSyncExternalStore → updateSyncExternalStore
  at renderWithHooks → beginWork → workLoopSync → renderRootSync
  at performWorkOnRoot → performSyncWorkOnRoot
  at flushSyncWorkAcrossRoots_impl
  at processRootScheduleInMicrotask
```

The terminal `processRootScheduleInMicrotask` is the sync re-render
scheduled by `forceStoreRerender`: a tap subscriber notification fires
against an index that was valid when the subscription was captured but
invalid by the time React processes the work.

## Three required ingredients

Each is necessary; removing any one stops the bug from firing within a
practical wait window.

1. **Many tap-driven index-keyed subscribers.** `Messages` reads
   `s.thread.messages.length` via `useAuiState` and maps to
   `len × REPLICAS` copies of `MessageByIndex` (default `REPLICAS=200`).
   Per-render cost exceeds React 19's frame budget → React time-slices.
2. **`startTransition` around `setMessages`.** Makes the parent
   re-render low-priority and interruptible.
3. **Interval-driven length churn.** A 16ms `setInterval` toggles the
   list between length 2 and length 1.

### Two things that look like they should matter but don't

- The bug fires with `Message = () => null` — no inner consumer is
  required. `ThreadMessageComponent`'s own
  `useAuiState((s) => s.message.role)` selector (inside
  `MessageByIndex`) is what throws.
- Stable message identities are fine; the parts content never needs to
  change. The race is purely about list length.

### One thing that does matter, and explains why `ThreadPrimitive.Messages` is too clean

The built-in `ThreadPrimitive.Messages`
(`packages/core/src/react/primitives/thread/ThreadMessages.tsx`)
memoizes its child array on `[messagesLength, children]` and wraps
`MessageByIndex` in `React.memo` keyed on `prev.index === next.index`.
On a 2 → 1 toggle, the surviving `key=0` child keeps the same `index`
prop and React skips its re-render.

Our `Messages` uses keys `0..(len × REPLICAS)` with `index={i % len}`.
On a 2 → 1 toggle, half the surviving children's `index` flips from 1
to 0 — they re-render, re-subscribe at a new tap path, and one of them
catches the list mid-shrink. Seluj78's app hits the same race naturally
because real WS-driven message turnover (id changes, role flips,
content updates) keeps invalidating MessageByIndex's memo even with
stable indices.

## Hypothesis

The bug is **not** that `useSyncExternalStore`'s render-phase
`getSnapshot` is unguarded. It's that `useResource`
(`packages/tap/src/react/use-resource.ts`) mutates tap-root state
*during the React render body*:

- `setRootVersion(root, version)` inside the render body
  (line 44) assigns `root.version`, conditionally clears
  `dirtyCells`, and resets `cell.workInProgress` to `cell.current`.
- `renderResourceFiber(fiber, element.props)` (line 50) runs the
  entire resource tree synchronously, mutating each fiber's `cells`
  (state cells get queued actions applied, memo cells recompute).
- The `useReducer` reducer itself runs `setRootVersion` and `cb()`
  with side effects, violating React's "reducers are pure and may be
  replayed" invariant.

Under concurrent rendering, these mid-render mutations interleave with
sibling fibers' `useSyncExternalStore` reads, opening a window where a
child fiber's `getSnapshot` walks a partially-shrunk tap root keyed on
a pre-shrink index. `tapClientLookup.get` is just the first surface
that notices — it throws on out-of-range, where Redux/Zustand
selectors would return `undefined`.

## Where to fix

Candidates in `packages/tap/src/react/use-resource.ts`:

- Move `setRootVersion` and `renderResourceFiber` into a
  `useSyncExternalStore`-driven snapshot — cache lazily, let React's
  snapshot machinery handle re-render scheduling.
- Split the tap-root into a *render snapshot* (immutable per React
  render) and a *commit state* (updated only in `useLayoutEffect`).
  Concurrent readers see the render snapshot; commit state advances
  only between React commits.

`packages/tap/src/hooks/tap-resources.ts` and
`packages/store/src/tapClientList.ts` likely have the same
mid-render-mutation anti-pattern; audit both as part of the fix.

## References

- [#3652](https://github.com/assistant-ui/assistant-ui/issues/3652) — issue thread.
- [PR #4002](https://github.com/assistant-ui/assistant-ui/pull/4002) — shashank-100's stable-ID fix for `ThreadListItems` (one variant).
- [clocasto-wandb minimal repro](https://github.com/clocasto-wandb/example-assistant-ui-tap-crash-bug) — React 18 legacy mode case with a `useAuiState` try/catch band-aid.
- [React 18 WG #86](https://github.com/reactwg/react-18/discussions/86) — Andrew Clark on `useSyncExternalStore` design.
- `packages/tap/src/react/use-resource.ts` — the side-effect-during-render integration.
- `packages/tap/src/hooks/tap-resources.ts` — list rendering with mid-render `fibers` Map mutation.
- `packages/store/src/tapClientList.ts` — `initialDataHandles` ref-array mutation in state initializer.
- `packages/store/src/tapClientLookup.ts:65` — surface where the throw originates.
