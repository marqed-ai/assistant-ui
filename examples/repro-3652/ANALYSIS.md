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

## Pure-React control (`/pure-react`) — same shape, same store
   contract, but no tap

Side-by-side with the main repro, `app/pure-react/page.tsx` builds the
identical setup against a plain `useSyncExternalStore`-backed store:
same 200 replicas, same `i % len` index reshuffling, same 16ms
toggle, same `startTransition` wrap, same out-of-bounds throw in the
store's selector.

**Result:** 2300+ churn cycles, zero throws. React 19's
`useSyncExternalStore` is guarding zombie subscribers well enough in
this shape — empirically via `checkIfSnapshotChanged`'s try/catch
(treats throw as "changed") combined with top-down sync
reconciliation (parent's re-render unmounts the zombie before its
re-render runs).

This is the load-bearing observation: **the bug is not in React. It
is created by tap.** A consumer-side band-aid in
`useAuiState`'s `getSnapshot` (catch-and-return-prev) would mask a
tap-specific issue rather than fix it.

## Updated hypothesis: lane mismatch between dispatch and notification

The pure-React control isolates what makes tap different. The
suspected mechanism:

- A `setMessages` dispatch inside `startTransition` arrives at tap's
  `useResource` via `useReducer.dispatch`. React schedules the host's
  re-render at TransitionLane (inherited from the dispatcher).
- Tap then notifies external subscribers (via
  `tapResourceRoot`'s `tapEffect` / `notifications.notifySubscribers`).
  React's `useSyncExternalStore` always schedules `forceStoreRerender`
  at SyncLane.
- Sync work runs before transition work, so the zombie children's
  re-renders begin **before** the host's (and therefore the
  parent-with-index-mapping's) transition re-render commits and
  unmounts them.
- In pure React, the parent's own `useSyncExternalStore` subscription
  fires from the same store notification → also SyncLane → both at
  the same priority → top-down reconciliation → no zombie window.

If this is right, the `useReducer` lane-coupling that tap relies on
to merge updates into React's render lane is *exactly* what creates
the gap: it lowers the parent's lane to match the dispatcher's
transition while the subscriber notification stays sync.

## What's been tried, and why each was rejected

- **`useAuiState` try/catch (cached-snapshot fallback).** Drafted on
  `packages/store/src/useAuiState.ts`. Made the existing
  `issue-3652-stale-subscriber.test.tsx` pass (with the assertion
  inverted). Reverted: pure-React control proves React already
  guards this shape, so any consumer-side catch is hiding a
  tap-specific lane gap rather than fixing it.

## Lane-mismatch theory — validated in pure React

`app/pure-react-lane-gap/page.tsx` is identical in shape to the
control but introduces the dispatch/notification lane split:

- Parent re-renders via `useState` dispatched inside
  `startTransition` (transition lane).
- Children subscribe via `useSyncExternalStore` to a *separate*
  plain store.
- Parent syncs its state into the store from a post-commit
  `useEffect` — `store.setItems` fires listeners synchronously,
  which React schedules at SyncLane via `forceStoreRerender`.

**Result:** the same `Index N out of bounds` fires repeatedly,
within seconds. Pure React, no tap, no assistant-ui. So React 19's
zombie-subscriber guards (`checkIfSnapshotChanged`'s try/catch +
top-down sync reconciliation) **do not survive a lane gap between
the parent's re-render and the store-notification re-render**.

One detail worth keeping: the lane-gap repro's stack ends in
`workLoopConcurrentByScheduler → renderRootConcurrent` (the
transition-lane render is what's in flight when the throw lands),
whereas the tap repro's stack ends in
`workLoopSync → renderRootSync → ... → processRootScheduleInMicrotask`
(a sync re-render scheduled by `forceStoreRerender`). The bug class
is the same — render-phase throw from a subscriber whose backing
state shifted out from under it — but the *exact* moment React
takes the throw differs. Worth tracing further when designing the
fix, but doesn't change the diagnosis.

## What the fix has to do

Tap's `useReducer` lane-coupling in `use-resource.ts` is load-bearing
and stays. The gap is on the notification side: tap schedules
external-subscriber re-renders independent of the dispatcher's lane.
Candidate fix shapes, in order of how much they touch:

1. **Drive subscriber notifications from the host's React lifecycle.**
   Instead of firing notifications from `tapResourceRoot`'s
   internal `tapEffect`, route them through a state update on the
   host fiber that already has the dispatcher's lane. This keeps
   `useResource` exactly as is.
2. **Wrap the notify call site itself in `startTransition`** when
   the dispatcher's lane is a transition. Needs tap to track the
   dispatching lane (the dispatcher tells us by calling
   `dispatchUpdate` from a transitioned `useReducer`).
3. **Replace `useSyncExternalStore` in `useAuiState` with a
   `useReducer` driven by tap's notification.** That ties
   consumers to the same dispatch lane as the host, eliminating
   the gap by construction — but is the largest behavior change.

The next concrete step is to read `tapResourceRoot` and the
`tapEffect → notifySubscribers` path end-to-end and pick the
smallest of (1)–(3) that closes the gap without disturbing
`useResource`.

## Where the fix would live (assuming the lane-mismatch theory holds)

The `useReducer` architecture in `packages/tap/src/react/use-resource.ts`
stays — it's load-bearing for merging tap updates into the React
render lane. The fix targets the notification side:

- `tapResourceRoot` (`packages/tap/src/tapResourceRoot.ts`) is where
  external subscribers are notified. Today the notify happens
  unconditionally from a `tapEffect`. The notification needs to be
  scheduled to run *after* the dispatching React update has
  reconciled, not eagerly from sync work that pre-empts it.
- Investigate whether wrapping the notify call in a
  `startTransition` (matching the dispatcher's priority) is correct
  — or whether the structural answer is to skip
  `useSyncExternalStore` entirely for the inner store and tie
  subscriber updates to the host's own re-render path.

## References

- [#3652](https://github.com/assistant-ui/assistant-ui/issues/3652) — issue thread.
- [PR #4002](https://github.com/assistant-ui/assistant-ui/pull/4002) — shashank-100's stable-ID fix for `ThreadListItems` (one variant).
- [clocasto-wandb minimal repro](https://github.com/clocasto-wandb/example-assistant-ui-tap-crash-bug) — React 18 legacy mode case with a `useAuiState` try/catch band-aid.
- [React 18 WG #86](https://github.com/reactwg/react-18/discussions/86) — Andrew Clark on `useSyncExternalStore` design.
- `packages/tap/src/react/use-resource.ts` — useReducer lane-coupling host (do **not** rewrite to `useSyncExternalStore`).
- `packages/tap/src/tapResourceRoot.ts` — inner root + subscriber notification (likely fix site).
- `packages/store/src/tapClientLookup.ts:65` — surface where the throw originates.
- `examples/repro-3652/app/page.tsx` — main tap-based repro (fires).
- `examples/repro-3652/app/pure-react/page.tsx` — pure-React control (clean).
