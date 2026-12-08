/** A Markdown table: its header row, the rule under it, then each row, every cell already written as Markdown, a `|` in one kept as text. */
export function markdownTable(header: ReadonlyArray<string>, rows: ReadonlyArray<ReadonlyArray<string>>): string {
  const line = (cells: ReadonlyArray<string>) => `| ${cells.map(escapePipes).join(" | ")} |`;
  return [line(header), line(header.map(() => "---")), ...rows.map(line)].join("\n");
}

/** A cell with each `|` not already escaped escaped, so a union like `"a" | "b"` stays in its cell rather than starting the next. */
function escapePipes(cell: string): string {
  return cell.replace(/(?<!\\)\|/g, "\\|");
}
