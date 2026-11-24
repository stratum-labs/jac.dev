import * as stylex from "@stylexjs/stylex";

import { SiteFavicon } from "@/marketing/features/sites/site-favicon";
import type { FetchedPage } from "@/marketing/features/hosted-tools/fetched-page";
import { Stack } from "@/ui/primitives/stack/stack";
import { Text } from "@/ui/primitives/text/text";
import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** A fetched page in reader view: the site, the page's title, its text cleaned of everything else, and how much there was. */
export function FetchedPageCard({ page }: { page: FetchedPage }) {
  return (
    <article {...stylex.props(styles.root)}>
      <Stack direction="row" align="center" gap="xs">
        <SiteFavicon site={page.site} />
        <Text as="span" size="xs" tone="subtle">
          {page.domain}
        </Text>
        <Text as="span" size="xs" tone="subtle" mono xstyle={styles.size}>
          {page.size}
        </Text>
      </Stack>
      <Text size="sm" weight="semibold">
        {page.title}
      </Text>
      <Text size="xs" tone="muted" xstyle={styles.text}>
        {page.text}
      </Text>
    </article>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: space.xxs,
    padding: space.sm,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: color.line,
    borderRadius: radius.lg,
    backgroundColor: color.surface,
  },
  size: { marginInlineStart: "auto", whiteSpace: "nowrap" },
  text: {
    display: "-webkit-box",
    WebkitBoxOrient: "vertical",
    WebkitLineClamp: 3,
    overflow: "hidden",
  },
});
