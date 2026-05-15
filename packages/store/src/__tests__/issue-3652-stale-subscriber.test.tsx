// @vitest-environment jsdom

/**
 * Reproduction for the bug class behind
 * https://github.com/assistant-ui/assistant-ui/issues/3652
 *
 * The user-visible symptom is:
 *   `tapClientLookup: Index 0 out of bounds (length: 0)`
 *
 * The stack reported is:
 *   getSnapshot @ useAuiState.js
 *   checkIfSnapshotChanged @ react-dom
 *   handleStoreChange @ react-dom
 *   notifySubscribers @ NotificationManager
 *
 * Mechanism: `useAuiState((s) => s.message.role)` installs a
 * `useSyncExternalStore` subscription. When the source list backing
 * `s.message` shrinks (e.g. thread switch -> empty messages), the
 * tap-store notifies subscribers BEFORE React commits a re-render that
 * would have unmounted the stale component. The store's `getSnapshot`
 * runs the selector, the selector reads `s.message.role`, the proxy
 * resolves the scope via the underlying lookup, the lookup detects
 * `index >= length` and throws.
 *
 * This test isolates the failure at the store layer. It does not boot
 * a full assistant-ui runtime; it stands in a minimal proxied state
 * whose `message` getter throws once the parent updates the list. That
 * is exactly the surface React's `checkIfSnapshotChanged` walks into.
 */

import type { ReactNode } from "react";
import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AuiProvider } from "../utils/react-assistant-context";
import { useAuiState } from "../useAuiState";
import { PROXIED_ASSISTANT_STATE_SYMBOL } from "../utils/proxied-assistant-state";

afterEach(() => {
  vi.restoreAllMocks();
});

type Listener = () => void;

/**
 * Stands in for an assistant-ui client whose `message` scope is a
 * Derived view over a list. When the list is non-empty,
 * `message.role` resolves; when empty, accessing `message` throws the
 * same way `tapClientLookup.get({ index: 0 })` would.
 */
const createTestAuiClient = (initialMessages: { role: string }[]) => {
  const listeners = new Set<Listener>();
  let messages = initialMessages;
  const scopeIndex = 0;

  // The proxied state reflects what a real ProxiedAssistantState would
  // expose: scope getters that resolve via the underlying client. Here
  // the `message` getter throws when the list is empty, mirroring the
  // `tapClientLookup: Index N out of bounds (length: 0)` path.
  const proxiedState = {
    get message() {
      if (scopeIndex >= messages.length) {
        throw new Error(
          `tapClientLookup: Index ${scopeIndex} out of bounds (length: ${messages.length})`,
        );
      }
      return messages[scopeIndex]!;
    },
  };

  const client = {
    subscribe: (listener: Listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    on: () => () => {},
    [PROXIED_ASSISTANT_STATE_SYMBOL]: proxiedState,
  } as const;

  return {
    client,
    shrinkToEmpty: () => {
      messages = [];
      // biome-ignore lint/suspicious/useIterableCallbackReturn: forEach intentional
      listeners.forEach((listener) => listener());
    },
  };
};

describe("issue #3652 — stale per-index subscriber after source list shrinks", () => {
  it("crashes the running useAuiState subscriber when the backing scope's list shrinks", () => {
    const testClient = createTestAuiClient([{ role: "assistant" }]);
    const wrapper = ({ children }: { children: ReactNode }) => (
      <AuiProvider value={testClient.client as never}>{children}</AuiProvider>
    );

    // Hook is mounted while the list has an item; getSnapshot returns
    // "assistant" cleanly. This installs an active subscription on the
    // store.
    const { result } = renderHook(
      () => useAuiState((s: any) => s.message.role),
      { wrapper },
    );
    expect(result.current).toBe("assistant");

    // List shrinks. The notification fires synchronously to all
    // subscribers, including this stale one whose component has not
    // yet been unmounted by a parent. The next getSnapshot resolves
    // `s.message` through a proxy that now throws bounds.
    //
    // This mirrors what happens in the real bug: `notifySubscribers`
    // fires from `useAui`'s root resource update path
    // (`tapResourceRoot.js`), React's `checkIfSnapshotChanged` calls
    // each subscriber's `getSnapshot`, and the selector blows up while
    // resolving the (now-stale) scope.
    expect(() => {
      act(() => {
        testClient.shrinkToEmpty();
      });
    }).toThrow(/tapClientLookup: Index 0 out of bounds \(length: 0\)/);
  });
});
