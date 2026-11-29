import { docsIndex } from "@/docs/docsIndex";
import { readDocsPage } from "@/docs/markdown/readDocsPage";

export function generateStaticParams() {
  return docsIndex().map((page) => ({ slug: page.slug }));
}

/** A docs page as Markdown, served at `/docs/<slug>.md` by the rewrite in next.config.ts. */
export async function GET(_request: Request, { params }: RouteContext<"/docs-markdown/[slug]">) {
  const source = readDocsPage((await params).slug);
  if (!source) return new Response("No docs page here.", { status: 404 });
  return new Response(source.published, { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
