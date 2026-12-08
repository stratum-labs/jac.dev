import type { ToolCallFlowData } from "@/docs/md/primitives/ToolCallFlow/ToolCallFlowData";
import { codeFence } from "@/docs/md/snippets/fences/codeFence";

/** A tool call's flow as a `flow` block (`{{flow:your-tools}}`): each message's lanes and title, then the lines it carries, indented, for readers of the Markdown; the page draws it as a diagram. */
export function flowFence(name: string, flow: ToolCallFlowData): string {
  const messages = flow.messages.map(({ from, to, title, lines }) => {
    const route = from === to ? flow.lanes[from] : `${flow.lanes[from]} → ${flow.lanes[to]}`;
    return [`${route}: ${title}`, ...lines.map((line) => `    ${line}`)].join("\n");
  });
  return codeFence(`flow ${name}`, messages.join("\n"));
}
