import { styles } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/RunBill.styles";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** What a run cost, and the customer it's billed to, ruled off under the run's totals. */
export function RunBill({ customer, costUsd }: { customer: string; costUsd: number }) {
  return (
    <Stack direction="row" align="center" justify="between" marginTop="xxs" paddingTop="xxs" xstyle={styles.bill}>
      <Text as="span" size="xs" tone="muted">
        Billed to {customer}
      </Text>
      <Text as="span" size="xs" weight="semibold" mono>
        ${costUsd.toFixed(4)}
      </Text>
    </Stack>
  );
}
