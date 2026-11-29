import { useMemo, useState } from "react";

import type { SearchHit } from "@/docs/DocsSearch/SearchHit";
import { type SearchIndex, useSearchIndex } from "@/docs/DocsSearch/useSearchIndex";

/** The most results a search lists. */
const RESULT_LIMIT = 30;

/** What the docs search holds while open: the query, what it found, the one highlighted, and whether the index has loaded. */
export type DocsSearchState = {
  query: string;
  setQuery: (query: string) => void;
  hits: ReadonlyArray<SearchHit>;
  highlighted?: SearchHit;
  highlight: (hit: SearchHit | undefined) => void;
  status: "loading" | "ready" | "failed";
};

/**
 * The docs search's state: before a query, every page in sidebar order; with
 * one, the sections that match it, best first.
 * @param open Whether the search is open: the index loads the first time it is.
 */
export function useDocsSearch(open: boolean): DocsSearchState {
  const index = useSearchIndex(open);
  const [query, setQuery] = useState("");
  const [highlighted, highlight] = useState<SearchHit>();
  const hits = useMemo(() => (index.status === "ready" ? findHits(index.index, query) : []), [index, query]);
  return { query, setQuery, hits, highlighted, highlight, status: index.status };
}

/** The pages, with no query; else the sections matching it, each with the words that matched. */
function findHits(index: SearchIndex, query: string): SearchHit[] {
  const words = query.trim();
  if (!words) return index.sections.filter((section) => section.heading === undefined).map((section) => ({ section, terms: [] }));
  return index.engine
    .search(words)
    .slice(0, RESULT_LIMIT)
    .flatMap((result) => {
      const section = index.byId.get(String(result.id));
      return section ? [{ section, terms: result.terms }] : [];
    });
}
