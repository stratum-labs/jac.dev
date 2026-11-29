import { Highlighted } from "@/docs/DocsSearch/Highlighted";
import { PreviewRuns } from "@/docs/DocsSearch/PreviewRuns";
import type { SearchBlock } from "@/docs/DocsSearch/searchSections";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** The most lines of a code sample the preview shows: the rest is a click away. */
const CODE_LINES = 14;

type PreviewBlockProps = {
  block: SearchBlock;
  terms: ReadonlyArray<string>;
};

/** One block of a section in the preview: a paragraph, a list item with its bullet, a table row, or the start of a code sample. */
export function PreviewBlock({ block, terms }: PreviewBlockProps) {
  if (block.kind === "code") {
    const lines = block.runs[0]?.text.split("\n") ?? [];
    const shown = lines.slice(0, CODE_LINES).join("\n") + (lines.length > CODE_LINES ? "\n…" : "");
    return (
      <Text as="pre" mono size="xs" pre fill="canvas" border="line" radius="md" padding="sm" overflow="hidden">
        <Highlighted text={shown} terms={terms} />
      </Text>
    );
  }
  if (block.kind === "item")
    return (
      <Stack direction="row" gap="xs">
        <Text as="span" size="sm" tone="subtle" aria-hidden>
          •
        </Text>
        <Text size="sm" tone="muted" leading="relaxed">
          <PreviewRuns runs={block.runs} terms={terms} />
        </Text>
      </Stack>
    );
  return (
    <Text size="sm" tone="muted" leading="relaxed">
      <PreviewRuns runs={block.runs} terms={terms} />
    </Text>
  );
}
