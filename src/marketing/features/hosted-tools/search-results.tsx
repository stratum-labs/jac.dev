import * as stylex from "@stylexjs/stylex";

import { SearchResultItem } from "@/marketing/features/hosted-tools/search-result-item";
import type { SearchResult } from "@/marketing/features/hosted-tools/web-search-results";
import { space } from "@/ui/tokens/space.stylex";

/** Web results as a search page lists them. */
export function SearchResults({ results }: { results: ReadonlyArray<SearchResult> }) {
  return (
    <ol {...stylex.props(styles.root)}>
      {results.map((result) => (
        <SearchResultItem key={result.title} result={result} />
      ))}
    </ol>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: space.sm,
    margin: 0,
    padding: 0,
    listStyle: "none",
  },
});
