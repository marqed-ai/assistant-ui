"use client";

/**
 * CONTROL — same shape as the main repro but no tap, no assistant-ui.
 * Just React + a plain external store consumed via `useSyncExternalStore`.
 *
 * If this fires "Index N out of bounds" from the same React stack
 * the main repro hits, the bug class is a React-19 zombie-subscriber
 * issue and the fix belongs at the consumer (`useAuiState`'s
 * `getSnapshot`). If this stays clean, tap's architecture creates
 * the read window and the fix has to live in tap.
 *
 * The banner counts errors observed via `window.onerror` and
 * `unhandledrejection`. Tick counter confirms the interval is firing.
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

function Items() {
  const len = useSyncExternalStore(
    store.subscribe,
    store.getLength,
    () => 0,
  );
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

type Mode = "transition" | "sync";

export default function PureReactPage() {
  const [tick, setTick] = useState(0);
  const [errors, setErrors] = useState(0);
  const [latest, setLatest] = useState("");
  const [mode, setMode] = useState<Mode>("transition");
  const modeRef = useRef(mode);
  modeRef.current = mode;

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

  useEffect(() => {
    const id = setInterval(() => {
      setTick((t) => t + 1);
      const next = store.state.items.length === 2 ? SHRUNK : FULL;
      if (modeRef.current === "transition") {
        startTransition(() => {
          try {
            store.setItems(next);
          } catch (e) {
            // surface listener throws (React's handleStoreChange ->
            // checkIfSnapshotChanged calls getSnapshot synchronously)
            setErrors((c) => c + 1);
            setLatest(`[listener-throw] ${(e as Error).message}`);
          }
        });
      } else {
        try {
          store.setItems(next);
        } catch (e) {
          setErrors((c) => c + 1);
          setLatest(`[listener-throw] ${(e as Error).message}`);
        }
      }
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
        <strong>Pure React control</strong> · tick: {tick} · errors:{" "}
        {errors} · mode: {mode}
        {errors > 0 && <pre style={{ margin: 0 }}>{latest}</pre>}
      </div>
      <div style={{ display: "flex", gap: 8, padding: 8 }}>
        <button onClick={() => setMode("transition")} type="button">
          startTransition
        </button>
        <button onClick={() => setMode("sync")} type="button">
          sync setItems
        </button>
      </div>
      <Items />
    </>
  );
}
