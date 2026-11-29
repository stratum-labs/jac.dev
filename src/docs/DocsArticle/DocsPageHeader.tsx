import type { Token } from "marked";

import { DocsPageActions } from "@/docs/DocsArticle/DocsPageActions";
import type { DocsSource } from "@/docs/markdown/readDocsPage";
import { MarkdownInline } from "@/docs/MarkdownBody/MarkdownInline";
import { Eyebrow } from "@/ui/primitives/Eyebrow/Eyebrow";
import { Heading } from "@/ui/primitives/Heading/Heading";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** The top of a docs page: its group, its title, its Markdown actions, and its lead. */
export function DocsPageHeader({ source, title, lead }: { source: DocsSource; title: string; lead: Token[] }) {
  return (
    <Stack as="header" gap="md">
      <Eyebrow>{source.group}</Eyebrow>
      <Heading level={1} size="xl">
        {title}
      </Heading>
      <DocsPageActions source={source} />
      {lead.length > 0 && (
        <Text size="lg" tone="muted">
          <MarkdownInline tokens={lead} />
        </Text>
      )}
    </Stack>
  );
}
