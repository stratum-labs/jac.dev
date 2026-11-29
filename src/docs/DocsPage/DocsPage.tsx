import { notFound } from "next/navigation";

import { DocsArticle } from "@/docs/DocsArticle/DocsArticle";
import { DocsShell } from "@/docs/DocsShell/DocsShell";
import { DocsSidebar } from "@/docs/DocsSidebar/DocsSidebar";
import { DocsToc } from "@/docs/DocsToc/DocsToc";
import { parseDocsMarkdown } from "@/docs/markdown/parseDocsMarkdown";
import { readDocsPage } from "@/docs/markdown/readDocsPage";

/**
 * A docs page by the slug in its URL: the sidebar, the article, and its
 * headings on the side. A slug with no page is a 404. It reads the URL, so
 * the route renders it under a `Suspense` boundary.
 */
export async function DocsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const source = readDocsPage(slug);
  if (!source) notFound();
  const document = parseDocsMarkdown(source.markdown);
  return (
    <DocsShell sidebar={<DocsSidebar active={slug} />} toc={<DocsToc entries={document.toc} />}>
      <DocsArticle source={source} document={document} />
    </DocsShell>
  );
}
