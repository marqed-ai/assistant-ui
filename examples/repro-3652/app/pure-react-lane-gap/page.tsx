"use client";

/**
 * EXPERIMENT — tests the "lane-mismatch" hypothesis for issue #3652.
 *
 * Pure React, no tap. Difference vs `/pure-react`:
 *   - The *parent* re-renders via `useState` dispatched inside
 *     `startTransition` (TransitionLane), NOT via `useSyncExternalStore`.
 *   - The *children* subscribe via `useSyncExternalStore` to a
 *     separate plain store.
 *   - The parent syncs its state into the children's store from a
 *     `useEffect` (post-commit). The store's `setItems` notifies
 *     subscribers synchronously, which React schedules at SyncLane
 *     via `forceStoreRerender`.
 *
 * That decouples the parent's re-render lane (transition) from the
 * children's re-render lane (sync) — exactly the gap tap creates,
 * because tap dispatches via `useReducer` (inherits dispatcher's
 * lane) but notifies external subscribers at sync.
 *
 * If this fires `Index N out of bounds` from the same React stack
 * shape as the main repro, the lane-mismatch theory is validated and
 * the fix target is `packages/tap/src/tapResourceRoot.ts`'s
 * notification scheduling. If it stays clean, the lane theory is
 * wrong and we need to keep looking.
 *
 * As a backstop, a second `useState` toggle drives the parent state
 * without going through the store at all, so the parent re-renders
 * regardless of store changes (mirrors tap's host re-render driven
 * by the useReducer dispatch).
 */

import {
  startTransition,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const REPLICAS = 200;

type Item = { role: string };

class ItemsStore {
  state: { items: Item[] } = { items: [{ role: "user" }, { role: "asst" }] };
  listeners = new Set<() => void>();

  subscribe = (l: () => void) => {
    this.listeners.add(l);
    return () => {
      this.listeners.delete(l);
    };
  };

  getLength = () => this.state.items.length;
  getRoleAt = (index: number): string => {
    const items = this.state.items;
    if (index < 0 || index >= items.length) {
      throw new Error(
        `Index ${index} out of bounds (length: ${items.length})`,
      );
    }
    return items[index]!.role;
  };

  setItems(items: Item[]) {
    this.state = { items };
    for (const l of this.listeners) l();
  }
}

const store = new ItemsStore();

function ItemAtIndex({ index }: { index: number }) {
  const role = useSyncExternalStore(
    store.subscribe,
    () => store.getRoleAt(index),
    () => "ssr",
  );
  return <span>{role}</span>;
}

/**
 * Parent re-renders from `useState` (transition lane). The length is
 * read from React state, NOT from the store — so this fiber's
 * re-render is bound to the dispatch lane, not the store's notify
 * lane. The store still drives child subscribers.
 */
function Items({ items }: { items: Item[] }) {
  const len = items.length;
  return (
    <>
      {Array.from({ length: len * REPLICAS }, (_, i) => (
        <ItemAtIndex key={i} index={i % len} />
      ))}
    </>
  );
}

const FULL: Item[] = [{ role: "user" }, { role: "asst" }];
const SHRUNK: Item[] = [{ role: "user" }];

export default function LaneGapPage() {
  const [items, setItems] = useState<Item[]>(FULL);
  const [tick, setTick] = useState(0);
  const [errors, setErrors] = useState(0);
  const [latest, setLatest] = useState("");

  // Sync React state -> external store from a post-commit effect.
  // The store's setItems fires listeners synchronously; React's
  // useSyncExternalStore schedules subscriber re-renders at SyncLane,
  // while *this* component's transition-lane re-render is what got
  // us here. That's the lane gap.
  useEffect(() => {
    try {
      store.setItems(items);
    } catch (e) {
      setErrors((c) => c + 1);
      setLatest(`[listener-throw] ${(e as Error).message}`);
    }
  }, [items]);

  useEffect(() => {
    const onError = (e: ErrorEvent) => {
      setErrors((c) => c + 1);
      setLatest(`[error] ${e.message}`);
    };
    const onRejection = (e: PromiseRejectionEvent) => {
      setErrors((c) => c + 1);
      setLatest(`[rejection] ${String(e.reason)}`);
    };
    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);

  const itemsRef = useRef(items);
  itemsRef.current = items;

  useEffect(() => {
    const id = setInterval(() => {
      setTick((t) => t + 1);
      startTransition(() => {
        setItems(itemsRef.current.length === 2 ? SHRUNK : FULL);
      });
    }, 16);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <div
        style={{
          padding: 8,
          background: errors > 0 ? "#fee" : "#efe",
          border: `1px solid ${errors > 0 ? "#c00" : "#0a0"}`,
          fontFamily: "monospace",
          fontSize: 12,
        }}
      >
        <strong>Pure React — lane-gap experiment</strong> · tick: {tick}{" "}
        · errors: {errors}
        {errors > 0 && <pre style={{ margin: 0 }}>{latest}</pre>}
      </div>
      <Items items={items} />
    </>
  );
}
