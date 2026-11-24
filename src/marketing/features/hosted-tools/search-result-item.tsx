import * as stylex from "@stylexjs/stylex";

import type { SearchResult } from "@/marketing/features/hosted-tools/web-search-results";
import { SiteFavicon } from "@/marketing/features/sites/site-favicon";
import { Stack } from "@/ui/primitives/stack/stack";
import { Text } from "@/ui/primitives/text/text";
import { color } from "@/ui/tokens/color.stylex";
import { truncateStyles } from "@/ui/styles/truncate-styles";

/** One web result: its favicon beside where it lives, its title, and a line of it. */
export function SearchResultItem({ result }: { result: SearchResult }) {
  return (
    <Stack as="li" direction="row" align="start" gap="sm">
      <SiteFavicon site={result.site} size="md" />
      <Stack gap="none" xstyle={styles.text}>
        <Text as="span" size="xs" tone="subtle" xstyle={truncateStyles.line}>
          {result.url}
        </Text>
        <Text as="span" size="sm" weight="medium" xstyle={[truncateStyles.line, styles.title]}>
          {result.title}
        </Text>
        <Text as="span" size="xs" tone="muted" xstyle={truncateStyles.line}>
          {result.snippet}
        </Text>
      </Stack>
    </Stack>
  );
}

const styles = stylex.create({
  text: { flexGrow: 1 },
  title: { color: color.accent },
});
