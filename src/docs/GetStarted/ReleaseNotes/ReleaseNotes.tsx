import { docsCatalog } from "@/docs/catalog/docsCatalog";
import { Docs } from "@/docs/Docs";
import { ReleaseTimeline } from "@/docs/GetStarted/ReleaseNotes/ReleaseTimeline/ReleaseTimeline";
import { releaseTimeline } from "@/docs/GetStarted/ReleaseNotes/releaseTimeline";
import { PageHeader } from "@/docs/md/primitives/MarkdownPage/Article/PageHeader";
import { parseDocsMarkdown } from "@/docs/md/parseDocsMarkdown";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** The Release notes page, drawn from releaseNotes.md beside it and its notes: the docs' header and actions over a timeline of what shipped, month by month, its months and entries listed on the side. */
export function ReleaseNotes() {
  const source = docsCatalog.source("release-notes");
  if (!source) throw new Error(`The docs' nav lists no "release-notes" page.`);
  const document = parseDocsMarkdown(source.markdown);
  return (
    <Docs active="release-notes" toc={document.toc}>
      <Stack as="article" gap="xxl" maxWidth={880}>
        <PageHeader source={source} title={document.title} lead={document.lead} />
        <ReleaseTimeline months={releaseTimeline(document.blocks)} />
      </Stack>
    </Docs>
  );
}
