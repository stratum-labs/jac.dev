import type { Product } from "@/billing/pricing";
import { ToolActions } from "@/docs/GetStarted/Overview/HostedTools/ToolActions";
import { ToolStats } from "@/docs/GetStarted/Overview/HostedTools/ToolStats";
import { overviewCopy } from "@/docs/GetStarted/Overview/overviewCopy";
import { Heading } from "@/ui/primitives/Heading/Heading";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** One hosted tool on a warm card: its name and constructor, what it's for, its facts, and the ways to use it. */
export function ToolCard({ product }: { product: Product }) {
  const card = overviewCopy.tools.cards[product.id as keyof typeof overviewCopy.tools.cards];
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
      <ToolStats product={product} stats={card.stats} />
      <ToolActions />
    </Stack>
  );
}
