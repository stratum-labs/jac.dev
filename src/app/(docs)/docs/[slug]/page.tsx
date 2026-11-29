import { Suspense } from "react";

import { docsIndex } from "@/docs/docsIndex";
import { DocsPage } from "@/docs/DocsPage/DocsPage";
import { DocsPageFallback } from "@/docs/DocsPage/DocsPageFallback";
import { docsMetadata } from "@/docs/docsMetadata";

export function generateStaticParams() {
  return docsIndex()
    .filter((page) => page.slug !== "overview")
    .map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: PageProps<"/docs/[slug]">) {
  return docsMetadata((await params).slug);
}

export default function DocsSlugPage({ params }: PageProps<"/docs/[slug]">) {
  return (
    <Suspense fallback={<DocsPageFallback />}>
      <DocsPage params={params} />
    </Suspense>
  );
}
