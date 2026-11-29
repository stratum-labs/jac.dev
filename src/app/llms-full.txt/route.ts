import { docsIndex } from "@/docs/docsIndex";
import { readDocsPage } from "@/docs/markdown/readDocsPage";

/** Every docs page as Markdown, in sidebar order, in one file: for an LLM to read the docs whole. */
export function GET() {
  const text = docsIndex()
    .map((page) => readDocsPage(page.slug)?.published ?? "")
    .join("\n\n---\n\n");
  return new Response(`${text}\n`, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
