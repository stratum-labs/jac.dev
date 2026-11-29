import type MiniSearch from "minisearch";

import { sectionText } from "@/docs/DocsSearch/sectionText";
import type { SearchSection } from "@/docs/DocsSearch/searchSections";

/** How the docs' search weighs and matches words. */
const engineConfig = {
  /** A word in a section's heading counts this many times one in its text. */
  headingBoost: 3,
  /** A word in its page's title counts this many times one in its text. */
  pageBoost: 2,
  /** How far a word may be misspelt, as a share of its letters. */
  fuzziness: 0.2,
  /** The fewest letters a word needs before a misspelling still matches it: shorter ones match as typed. */
  fuzzyFrom: 5,
};

/**
 * The docs' sections indexed for search, MiniSearch loaded only now, when the
 * reader first searches. Every word of a query must match, each as the start
 * of a word, so results narrow as they type.
 */
export async function buildSearchEngine(sections: ReadonlyArray<SearchSection>): Promise<MiniSearch<SearchSection>> {
  const { default: MiniSearchEngine } = await import("minisearch");
  const engine = new MiniSearchEngine<SearchSection>({
    fields: ["page", "heading", "text"],
    extractField: readField,
    searchOptions: {
      boost: { heading: engineConfig.headingBoost, page: engineConfig.pageBoost },
      prefix: true,
      fuzzy: (term) => (term.length >= engineConfig.fuzzyFrom ? engineConfig.fuzziness : false),
      combineWith: "AND",
    },
  });
  engine.addAll([...sections]);
  return engine;
}

/** A section's field, as MiniSearch reads it: its id, page and heading as they are, its text from its blocks. */
function readField(section: SearchSection, field: string): string {
  if (field === "text") return sectionText(section);
  if (field === "id" || field === "page" || field === "heading") return section[field] ?? "";
  return "";
}
