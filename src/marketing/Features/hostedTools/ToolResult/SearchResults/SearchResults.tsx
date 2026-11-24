import { SearchResultItem } from "@/marketing/Features/hostedTools/ToolResult/SearchResults/SearchResultItem";
import type { SearchResult } from "@/marketing/Features/hostedTools/ToolResult/SearchResults/webSearchResults";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** Web results as a search page lists them. */
export function SearchResults({ results }: { results: ReadonlyArray<SearchResult> }) {
  return (
    <Stack as="ol" gap="sm">
      {results.map((result) => (
        <SearchResultItem key={result.title} result={result} />
      ))}
    </Stack>
  );
}
