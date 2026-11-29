import { SearchResultItem } from "@/docs/DocsSearch/SearchResultItem";
import type { SearchHit } from "@/docs/DocsSearch/SearchHit";
import { searchCopy } from "@/docs/DocsSearch/searchCopy";
import type { DocsSearchState } from "@/docs/DocsSearch/useDocsSearch";
import { CommandGroup } from "@/ui/CommandPalette/CommandGroup";
import { CommandList } from "@/ui/CommandPalette/CommandList";

type SearchResultsProps = {
  search: DocsSearchState;
  onChoose: (hit: SearchHit) => void;
};

/** The list beside the preview: every page before a query, the sections that match one after, or why there's nothing. */
export function SearchResults({ search, onChoose }: SearchResultsProps) {
  return (
    <CommandList empty={emptyLine(search.status)}>
      <CommandGroup label={search.query.trim() ? searchCopy.results : searchCopy.pages}>
        {search.hits.map((hit, index) => (
          <SearchResultItem key={hit.section.id} hit={hit} index={index} onChoose={() => onChoose(hit)} />
        ))}
      </CommandGroup>
    </CommandList>
  );
}

/** What the list says with nothing in it: still loading, failed to load, or nothing matched. */
function emptyLine(status: DocsSearchState["status"]): string {
  if (status === "loading") return searchCopy.loading;
  if (status === "failed") return searchCopy.failed;
  return searchCopy.empty;
}
