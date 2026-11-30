import { styles } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/RunTurns/FinishedEventCard/RunBill.styles";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** What a run cost, and the customer it's billed to, ruled off under the run's totals. */
export function RunBill({ customer, cost }: { customer: string; cost: string }) {
  return (
    <Stack direction="row" align="center" justify="between" marginTop="xxs" paddingTop="xxs" xstyle={styles.bill}>
      <Text as="span" size="xs" tone="muted" truncate>
        Billed to {customer}
      </Text>
      <Text as="span" size="xs" weight="semibold" mono>
        {cost}
      </Text>
    </Stack>
  );
}
