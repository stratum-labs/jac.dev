import { docsIndex } from "@/docs/docsIndex";
import { product } from "@/site/product";

/** The docs for LLMs, per llmstxt.org: what JAC is, then every page as Markdown, by group. */
export function GET() {
  const pages = docsIndex();
  const groups = [...new Set(pages.map((page) => page.group))];
  const sections = groups.map((group) =>
    [`## ${group}`, ...pages.filter((page) => page.group === group).map((page) => `- [${page.title}](${page.href}.md): ${page.summary}`)].join("\n"),
  );
  const text = [`# ${product.name}`, `> ${product.description}`, ...sections, "Every page at once: [/llms-full.txt](/llms-full.txt)"].join("\n\n");
  return new Response(`${text}\n`, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
