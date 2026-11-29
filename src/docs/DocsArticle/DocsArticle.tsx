import { DocsPageHeader } from "@/docs/DocsArticle/DocsPageHeader";
import type { DocsDocument } from "@/docs/markdown/parseDocsMarkdown";
import type { DocsSource } from "@/docs/markdown/readDocsPage";
import { MarkdownBody } from "@/docs/MarkdownBody/MarkdownBody";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** A docs page's article, a reading column wide: its header (group, title, actions, lead), then its body. */
export function DocsArticle({ source, document }: { source: DocsSource; document: DocsDocument }) {
  return (
    <Stack as="article" gap="xl" maxWidth={720}>
      <DocsPageHeader source={source} title={document.title} lead={document.lead} />
      <MarkdownBody blocks={document.blocks} />
    </Stack>
  );
}
