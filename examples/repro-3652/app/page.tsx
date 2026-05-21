"use client";

/**
 * Minimal reproduction for
 * https://github.com/assistant-ui/assistant-ui/issues/3652
 *
 *   tapClientLookup: Index N out of bounds (length: M)
 *
 * Run `pnpm --filter repro-3652 dev`, open the page, watch the
 * DevTools console — the error appears within a few seconds.
 *
 * Three ingredients:
 *   1. Many tap-driven index-keyed subscribers — `Messages` reads
 *      the list length via `useAuiState`, then maps to `REPLICAS`
 *      copies of `MessageByIndex` with `i % len` indices. Per-render
 *      cost exceeds the React 19 frame budget (forcing time-slicing)
 *      and shrinks change half the surviving children's `index`
 *      prop (forcing MessageByIndex to re-subscribe mid-flight).
 *   2. `startTransition` around `setMessages` so the parent
 *      re-render is low-priority and interruptible.
 *   3. Interval-driven churn that shrinks and grows the list.
 *
 * Note on the open-coded `Messages`: we don't use
 * `ThreadPrimitive.Messages` because it memoizes its child array on
 * `messagesLength` and wraps `MessageByIndex` in `React.memo` — so
 * surviving children don't see prop changes on a length toggle, and
 * the race window doesn't open under synthetic churn. Seluj78's app
 * hits the bug via real WS-driven multi-fiber load; this repro
 * substitutes that load with the `i % len` reshuffling pattern.
 */

import { startTransition, useEffect, useState } from "react";
import {
  AssistantRuntimeProvider,
  ThreadPrimitive,
  useAuiState,
  useExternalStoreRuntime,
  type ThreadMessageLike,
} from "@assistant-ui/react";

const REPLICAS = 200;

const USER: ThreadMessageLike = {
  id: "u",
  role: "user",
  content: [{ type: "text", text: "hi" }],
};
const ASSISTANT: ThreadMessageLike = {
  id: "a",
  role: "assistant",
  content: [{ type: "text", text: "hello" }],
};

const Message = () => null;

function Messages() {
  const len = useAuiState((s) => s.thread.messages.length);
  return (
    <>
      {Array.from({ length: len * REPLICAS }, (_, i) => (
        <ThreadPrimitive.MessageByIndex
          key={i}
          index={i % len}
          components={{ Message }}
        />
      ))}
    </>
  );
}

export default function Page() {
  const [messages, setMessages] = useState([USER, ASSISTANT]);

  const runtime = useExternalStoreRuntime({
    messages,
    isRunning: false,
    convertMessage: (m: ThreadMessageLike) => m,
    onNew: async () => {},
  });

  useEffect(() => {
    const id = setInterval(() => {
      startTransition(() => {
        setMessages((m) => (m.length === 2 ? [USER] : [USER, ASSISTANT]));
      });
    }, 16);
    return () => clearInterval(id);
  }, []);

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <h1 style={{ fontSize: 16, padding: 8 }}>
        Issue #3652 — open DevTools, wait a few seconds
      </h1>
      <Messages />
    </AssistantRuntimeProvider>
  );
}
