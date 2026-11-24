/** The file the client tool edits, line by line, each indented by its depth (null: the line it replaces). Sample data. */
export const editorFile: ReadonlyArray<{
  text: string;
  indent?: number;
} | null> = [
  { text: 'import { connect } from "jac/client";' },
  null,
  { text: "" },
  { text: "export async function load(url: string) {" },
  { text: "const res = await fetch(url, {", indent: 1 },
  { text: "signal: AbortSignal.timeout(timeout),", indent: 2 },
  { text: "});", indent: 1 },
];
