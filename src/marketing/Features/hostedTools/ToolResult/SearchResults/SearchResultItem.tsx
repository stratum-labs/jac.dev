import type { SearchResult } from "@/marketing/Features/hostedTools/ToolResult/SearchResults/webSearchResults";
import { SiteFavicon } from "@/marketing/Features/sites/SiteFavicon";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** One web result: its favicon beside where it lives, its title, and a line of it. */
export function SearchResultItem({ result }: { result: SearchResult }) {
  return (
    <Stack as="li" direction="row" align="start" gap="sm">
      <SiteFavicon site={result.site} size="md" />
      <Stack gap="none" grow>
        <Text as="span" size="xs" tone="subtle" truncate>
          {result.url}
        </Text>
        <Text as="span" size="sm" weight="medium" tone="accent" truncate>
          {result.title}
        </Text>
        <Text as="span" size="xs" tone="muted" truncate>
          {result.snippet}
        </Text>
      </Stack>
    </Stack>
  );
}
