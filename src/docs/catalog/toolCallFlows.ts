import { clientToolsFlow } from "@/docs/Tools/ClientTools/clientToolsFlow";
import type { ToolCallFlowData } from "@/docs/md/primitives/ToolCallFlow/ToolCallFlowData";
import { yourToolsFlow } from "@/docs/Tools/YourTools/yourToolsFlow";

/** Each page's tool call diagram, by the name its Markdown draws it under (`{{flow:your-tools}}`). */
export const toolCallFlows: Readonly<Record<string, ToolCallFlowData>> = {
  "your-tools": yourToolsFlow,
  "client-tools": clientToolsFlow,
};
