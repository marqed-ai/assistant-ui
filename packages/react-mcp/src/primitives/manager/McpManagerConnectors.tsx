import { type FC, type ReactNode, memo, useMemo } from "react";
import { RenderChildrenWithAccessor, useAuiState } from "@assistant-ui/store";
import { McpConnectorByIndexProvider } from "../../context/McpConnectorByIndexProvider";
import type { MCPServerState } from "../../mcp-scope";

export namespace McpManagerPrimitiveConnectors {
  export type Props = {
    /**
     * Render function called once per connector. Receives a lazy `server`
     * accessor — reading it inside the render function subscribes to that
     * connector's state.
     */
    children: (value: { server: MCPServerState }) => ReactNode;
  };
}

const McpManagerPrimitiveConnectorsInner: FC<{
  children: (value: { server: MCPServerState }) => ReactNode;
}> = ({ children }) => {
  const length = useAuiState((s) => s.mcp.connectors.length);

  return useMemo(() => {
    if (length === 0) return null;
    return Array.from({ length }, (_, index) => (
      <McpConnectorByIndexProvider key={index} index={index}>
        <RenderChildrenWithAccessor
          getItemState={(aui) => aui.mcp().connector({ index }).getState()}
        >
          {(getItem) =>
            children({
              get server() {
                return getItem();
              },
            })
          }
        </RenderChildrenWithAccessor>
      </McpConnectorByIndexProvider>
    ));
  }, [length, children]);
};

/**
 * Renders all connectors declared on `McpManagerResource`.
 *
 * @example
 * ```tsx
 * <McpManagerPrimitive.Connectors>
 *   {({ server }) => (
 *     <McpServerPrimitive.Root>
 *       <McpServerPrimitive.Name />
 *       {server.connectionState === "error" && <p>{server.lastError?.message}</p>}
 *     </McpServerPrimitive.Root>
 *   )}
 * </McpManagerPrimitive.Connectors>
 * ```
 */
export const McpManagerPrimitiveConnectors: FC<McpManagerPrimitiveConnectors.Props> =
  memo(
    McpManagerPrimitiveConnectorsInner,
    (prev, next) => prev.children === next.children,
  );

McpManagerPrimitiveConnectors.displayName = "McpManagerPrimitive.Connectors";
