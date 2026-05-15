"use client";

/**
 * Reproduction for
 * https://github.com/assistant-ui/assistant-ui/issues/3652
 *
 * Uses `useLocalRuntime` + a `ThreadHistoryAdapter` that returns
 * messages on the first thread load and an empty thread on
 * subsequent loads. This mirrors the bug-report environment — a
 * thread persistence layer that fires async notifications when a
 * thread retargets to an empty list while older subtrees are still
 * mounted.
 *
 * Steps:
 *   1) `pnpm --filter repro-3652 dev`
 *   2) Open the dev URL.
 *   3) Page mounts with thread loaded (2 messages from history).
 *   4) Click "Switch to a new thread".
 *
 * Expected (bug): console shows
 *
 *     tapClientLookup: Index N out of bounds (length: 0)
 *
 * or some related stale-subscriber TypeError.
 */

import { useMemo } from "react";
import {
  AssistantRuntimeProvider,
  ExportedMessageRepository,
  RuntimeAdapterProvider,
  ThreadPrimitive,
  useLocalRuntime,
  useAuiState,
  type ChatModelAdapter,
  type ThreadHistoryAdapter,
  type ThreadMessageLike,
} from "@assistant-ui/react";

const noOp: ChatModelAdapter = { async *run() {} };

const TWO_MESSAGES: ThreadMessageLike[] = [
  { id: "m0", role: "user", content: [{ type: "text", text: "hi" }] },
  { id: "m1", role: "assistant", content: [{ type: "text", text: "hello" }] },
];

function MessagesByLength() {
  const len = useAuiState((s) => s.thread.messages.length);
  if (len === 0) return <p style={{ opacity: 0.6 }}>(no messages)</p>;
  return (
    <ul style={{ paddingLeft: 18 }}>
      {Array.from({ length: len }, (_, index) => (
        <li key={index}>
          <ThreadPrimitive.MessageByIndex
            index={index}
            components={{ Message: MessageRow }}
          />
        </li>
      ))}
    </ul>
  );
}

function MessageRow() {
  const role = useAuiState((s) => s.message.role);
  return <span>[{role}]</span>;
}

function SwitchPanel() {
  // Read from the runtime via the AUI proxy so we don't need to
  // thread a runtime ref through.
  const len = useAuiState((s) => s.thread.messages.length);
  return (
    <div style={{ marginTop: 12 }}>
      <button
        type="button"
        onClick={() => {
          // We rely on useAui at click time to find the active
          // runtime; see the click handler below.
          const ev = new CustomEvent("repro-3652:switch");
          window.dispatchEvent(ev);
        }}
        style={{
          padding: "8px 14px",
          background: "#222",
          color: "white",
          border: 0,
          borderRadius: 4,
          cursor: "pointer",
        }}
      >
        Switch to a new thread (currently {len})
      </button>
    </div>
  );
}

function Inner() {
  // Bounce switchToNewThread through a window event so the click
  // handler doesn't need a runtime ref — we wire it up imperatively
  // via assistantRuntimeProvider's underlying runtime.
  return (
    <>
      <h1 style={{ fontSize: 20, fontWeight: 600 }}>Issue #3652 repro</h1>
      <p>
        Mount with 2 messages (loaded from <code>ThreadHistoryAdapter</code>),
        then click switch. Open DevTools console.
      </p>
      <MessagesByLength />
      <SwitchPanel />
    </>
  );
}

export default function Page() {
  const history: ThreadHistoryAdapter = useMemo(() => {
    let calls = 0;
    return {
      load: async () => {
        calls += 1;
        if (calls === 1) {
          return ExportedMessageRepository.fromArray(TWO_MESSAGES);
        }
        return { messages: [] };
      },
      append: async () => {},
    };
  }, []);

  return (
    <RuntimeAdapterProvider adapters={{ history }}>
      <RuntimeRoot />
    </RuntimeAdapterProvider>
  );
}

function RuntimeRoot() {
  const runtime = useLocalRuntime(noOp);

  // Bridge the switch button's window event into a real
  // runtime.threads.switchToNewThread() call. This avoids needing a
  // ref through the tree.
  if (typeof window !== "undefined") {
    (window as unknown as { __repro_runtime: typeof runtime }).__repro_runtime =
      runtime;
    window.addEventListener("repro-3652:switch", () => {
      void runtime.threads.switchToNewThread();
    });
  }

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <Inner />
    </AssistantRuntimeProvider>
  );
}
