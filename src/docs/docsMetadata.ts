import "server-only";

import type { Metadata } from "next";

import { docsIndex } from "@/docs/docsIndex";

/** A docs page's title and search description, from its Markdown; empty for a slug with no page, which then 404s. */
export function docsMetadata(slug: string): Metadata {
  const page = docsIndex().find((entry) => entry.slug === slug);
  return page ? { title: page.title, description: page.summary } : {};
}
