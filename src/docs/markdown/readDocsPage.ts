import "server-only";

import { readFileSync } from "node:fs";
import { join } from "node:path";

import { type DocsNavPage, docsNav } from "@/docs/docsNav";
import { expandSnippets } from "@/docs/markdown/expandSnippets";

/** A docs page as written: its slug, its sidebar group, its header's action, and its Markdown with every snippet filled in. */
export type DocsSource = {
  slug: string;
  group: string;
  action?: DocsNavPage["action"];
  markdown: string;
  /** The page as the docs publish it, for "View as Markdown", "Copy for LLM" and llms-full.txt: its group as a small heading, then the page. */
  published: string;
};

const CONTENT = join(process.cwd(), "src/docs/content");

/** Reads a docs page by slug (`streaming-events` reads `content/streamingEvents.md`); `undefined` when no page has that slug. */
export function readDocsPage(slug: string): DocsSource | undefined {
  const entry = docsNav.find(({ pages }) => pages.some((page) => page.slug === slug));
  const page = entry?.pages.find((candidate) => candidate.slug === slug);
  if (!entry || !page) return undefined;
  const file = slug.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());
  const markdown = expandSnippets(readFileSync(join(CONTENT, `${file}.md`), "utf8"));
  return { slug, group: entry.group, action: page.action, markdown, published: `#### ${entry.group}\n\n${markdown}` };
}
