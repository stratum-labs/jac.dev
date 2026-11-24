import { bridgeCall } from "@/marketing/features/bridge/bridge-call";
import { editorFile } from "@/marketing/features/bridge/editor-file";
import { tokenize } from "@/ui/code/tokenize";

const line = (value: string) =>
  `${bridgeCall.prefix}${value}${bridgeCall.suffix}`;

/** The open file as TypeScript, the edited line as it was before the call. */
const source = editorFile
  .map((entry) =>
    entry === null
      ? line(bridgeCall.before)
      : `${"  ".repeat(entry.indent ?? 0)}${entry.text}`,
  )
  .join("\n");

/** The editor's file highlighted, and the line the client tool writes in place of the edited one. */
export async function bridgeCode() {
  const [lines, [after]] = await Promise.all([
    tokenize(source, "typescript"),
    tokenize(line(bridgeCall.after), "typescript"),
  ]);
  return { lines, after };
}
