import { type FC, type ReactNode, memo, useMemo } from "react";
import { useAuiState } from "@assistant-ui/store";
import { McpServerByIdProvider } from "../../context/McpServerByIdProvider";

export namespace McpManagerPrimitiveConnectors {
  export type Props = {
    children: ReactNode;
  };
}

export const McpManagerPrimitiveConnectors: FC<McpManagerPrimitiveConnectors.Props> =
  memo(({ children }) => {
    const ids = useAuiState((s) =>
      s.mcp.connectors.map((c) => c.id).join("\n"),
    );
    const idList = useMemo(() => (ids ? ids.split("\n") : []), [ids]);

    return (
      <>
        {idList.map((id) => (
          <McpServerByIdProvider key={id} id={id}>
            {children}
          </McpServerByIdProvider>
        ))}
      </>
    );
  });

McpManagerPrimitiveConnectors.displayName = "McpManagerPrimitive.Connectors";
