import type { Product } from "@/billing/pricing";
import { OverviewStat } from "@/docs/DocsOverview/OverviewTools/OverviewStat";
import { overviewCopy } from "@/docs/DocsOverview/overviewCopy";
import { toolPrice } from "@/docs/DocsOverview/toolPrice";
import { Button } from "@/ui/primitives/Button/Button";
import { Heading } from "@/ui/primitives/Heading/Heading";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** One hosted tool on a warm card: its name and constructor, what it's for, its price and what its step shows, and the ways to use it. */
export function OverviewToolCard({ product }: { product: Product }) {
  const card = overviewCopy.tools.cards[product.id as keyof typeof overviewCopy.tools.cards];
  const { primary, secondary } = overviewCopy.tools;
  return (
    <Stack as="article" gap="md" padding="lg" radius="xl" fill="surface">
      <Stack gap="xxs">
        <Heading level={3} size="md">
          {card.title}
        </Heading>
        <Text as="span" size="xs" tone="subtle" mono>
          {product.tool}()
        </Text>
      </Stack>
      <Text size="sm" tone="muted">
        {card.description}
      </Text>
      <Stack as="dl" gap="none" grow>
        <OverviewStat label={overviewCopy.tools.price} value={toolPrice(product)} />
        {card.stats.map((stat) => (
          <OverviewStat key={stat.label} label={stat.label} value={stat.value} />
        ))}
      </Stack>
      <Stack direction="row" gap="xs" wrap>
        <Button href={primary.href} size="sm" prefetch>
          {primary.label}
        </Button>
        <Button href={secondary.href} size="sm" variant="secondary">
          {secondary.label}
        </Button>
      </Stack>
    </Stack>
  );
}
