import "server-only";

import { docsHref } from "@/docs/docsHref";
import { docsNav } from "@/docs/docsNav";
import { parseDocsMarkdown } from "@/docs/markdown/parseDocsMarkdown";
import { readDocsPage } from "@/docs/markdown/readDocsPage";

/** A docs page's entry in the index: where it lives and what it's called. */
export type DocsIndexEntry = { slug: string; group: string; title: string; summary: string; href: string };

/** Every docs page in sidebar order, with the title and one-line summary its Markdown gives it: for the sidebar, metadata and llms.txt. */
export function docsIndex(): DocsIndexEntry[] {
  return docsNav.flatMap(({ group, pages }) =>
    pages.map(({ slug }) => {
      const source = readDocsPage(slug);
      if (!source) throw new Error(`docsNav lists "${slug}", which has no page.`);
      const { title, summary } = parseDocsMarkdown(source.markdown);
      return { slug, group, title, summary, href: docsHref(slug) };
    }),
  );
}
