import { bridgeCode } from "@/marketing/features/bridge/bridge-code";
import { ToolBridgeViz } from "@/marketing/features/bridge/tool-bridge-viz";

/** The client tool bridge, its editor's file highlighted on the server. */
export async function ToolBridge() {
  const { lines, after } = await bridgeCode();
  return <ToolBridgeViz lines={lines} after={after} />;
}
