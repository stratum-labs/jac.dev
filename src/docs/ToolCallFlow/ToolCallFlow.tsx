import { toolCallFlows } from "@/docs/ToolCallFlow/toolCallFlows";
import { SequenceDiagram } from "@/ui/SequenceDiagram/SequenceDiagram";

/** A tool call's flow on a docs page, by its name in `toolCallFlows`. An unknown name throws, so a typo fails the build. */
export function ToolCallFlow({ name }: { name: string }) {
  const flow = toolCallFlows[name];
  if (!flow) throw new Error(`No tool call flow is named "${name}".`);
  return <SequenceDiagram label={flow.label} lanes={flow.lanes} messages={flow.messages} />;
}
