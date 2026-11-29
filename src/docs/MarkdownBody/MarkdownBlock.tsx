import { CodeGroup } from "@/docs/CodeGroup/CodeGroup";
import type { DocsBlock } from "@/docs/markdown/parseDocsMarkdown";
import { DocsCallout } from "@/docs/MarkdownBody/DocsCallout";
import { DocsHeading } from "@/docs/MarkdownBody/DocsHeading";
import { DocsList } from "@/docs/MarkdownBody/DocsList";
import { DocsParagraph } from "@/docs/MarkdownBody/DocsParagraph";
import { DocsTable } from "@/docs/MarkdownBody/DocsTable";
import { ToolCallFlow } from "@/docs/ToolCallFlow/ToolCallFlow";

/** One block of a docs page, drawn by the part for its kind. */
export function MarkdownBlock({ block }: { block: DocsBlock }) {
  switch (block.kind) {
    case "heading":
      return <DocsHeading heading={block} />;
    case "paragraph":
      return <DocsParagraph tokens={block.tokens} />;
    case "list":
      return <DocsList ordered={block.ordered} items={block.items} />;
    case "code":
      return <CodeGroup samples={block.samples} />;
    case "flow":
      return <ToolCallFlow name={block.name} />;
    case "callout":
      return <DocsCallout tone={block.tone} tokens={block.tokens} />;
    case "table":
      return <DocsTable header={block.header} rows={block.rows} />;
  }
}
