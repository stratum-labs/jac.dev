import { bridgeCall } from "@/marketing/Features/bridge/bridgeCall";
import { editorFile } from "@/marketing/Features/bridge/EditorWindow/editorFile";
import { ToolBridgeViz } from "@/marketing/Features/bridge/ToolBridgeViz";
import { tokenize } from "@/ui/code/highlight/tokenize";

/** The editor's file highlighted, and the line the client tool writes in place of the edited one. */
async function highlightedFile() {
  const [lines, [after]] = await Promise.all([
    tokenize(source, "typescript"),
    tokenize(editedLine(bridgeCall.after), "typescript"),
  ]);
  return { lines, after };
}

/** The client tool bridge, its editor's file highlighted on the server. */
export async function ToolBridge() {
  const { lines, after } = await highlightedFile();
  return <ToolBridgeViz lines={lines} after={after} />;
}

/** The edited line with `value` as its string. */
const editedLine = (value: string) =>
  `${bridgeCall.prefix}${value}${bridgeCall.suffix}`;

/** The open file as TypeScript, the edited line as it was before the call. */
const source = editorFile
  .map((entry) =>
    entry === null
      ? editedLine(bridgeCall.before)
      : `${"  ".repeat(entry.indent ?? 0)}${entry.text}`,
  )
  .join("\n");
