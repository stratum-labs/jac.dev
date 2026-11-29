import { useEffect, useState } from "react";
import type MiniSearch from "minisearch";

import { buildSearchEngine } from "@/docs/DocsSearch/buildSearchEngine";
import type { SearchSection } from "@/docs/DocsSearch/searchSections";

/** The docs' sections, by id, and the engine that searches them. */
export type SearchIndex = { sections: ReadonlyArray<SearchSection>; byId: ReadonlyMap<string, SearchSection>; engine: MiniSearch<SearchSection> };

/** Where the index stands: still loading, ready, or failed to load. */
export type SearchIndexState = { status: "loading" } | { status: "ready"; index: SearchIndex } | { status: "failed" };

/** Where the server publishes every docs section. */
const INDEX_URL = "/docs/search.json";

/**
 * The docs' search index, fetched and built the first time the search opens,
 * so no page pays for it before a reader searches; kept from then on.
 * @param open Whether the search is open: it starts loading once this is first true.
 */
export function useSearchIndex(open: boolean): SearchIndexState {
  const [state, setState] = useState<SearchIndexState>({ status: "loading" });
  useEffect(() => {
    if (!open || state.status !== "loading") return;
    const abort = new AbortController();
    loadSearchIndex(abort.signal).then(
      (index) => setState({ status: "ready", index }),
      () => abort.signal.aborted || setState({ status: "failed" }),
    );
    return () => abort.abort();
  }, [open, state.status]);
  return state;
}

/** Fetches the sections and builds their engine. */
async function loadSearchIndex(signal: AbortSignal): Promise<SearchIndex> {
  const response = await fetch(INDEX_URL, { signal });
  if (!response.ok) throw new Error(`The docs' search index answered ${response.status}.`);
  const sections: SearchSection[] = await response.json();
  return { sections, byId: new Map(sections.map((section) => [section.id, section])), engine: await buildSearchEngine(sections) };
}
