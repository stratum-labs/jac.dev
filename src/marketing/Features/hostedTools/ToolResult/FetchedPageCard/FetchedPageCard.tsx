import { SiteFavicon } from "@/marketing/Features/sites/SiteFavicon";
import type { FetchedPage } from "@/marketing/Features/hostedTools/ToolResult/FetchedPageCard/fetchedPage";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** A fetched page in reader view: the site, the page's title, its text cleaned of everything else, and how much there was. */
export function FetchedPageCard({ page }: { page: FetchedPage }) {
  return (
    <Stack as="article" gap="xxs" padding="sm" border="line" radius="lg" fill="surface">
      <Stack direction="row" align="center" gap="xs">
        <SiteFavicon site={page.site} />
        <Text as="span" size="xs" tone="subtle">
          {page.domain}
        </Text>
        <Text as="span" size="xs" tone="subtle" mono nowrap push="end">
          {page.size}
        </Text>
      </Stack>
      <Text size="sm" weight="semibold">
        {page.title}
      </Text>
      <Text size="xs" tone="muted" clamp={3}>
        {page.text}
      </Text>
    </Stack>
  );
}
