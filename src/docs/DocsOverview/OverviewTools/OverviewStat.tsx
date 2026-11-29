import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** One fact on a card, ruled off from the one above: its name on the left, its value on the right. */
export function OverviewStat({ label, value }: { label: string; value: string }) {
  return (
    <Stack direction="row" justify="between" align="baseline" gap="sm" paddingBlock="sm" ruled="top">
      <Text as="dt" size="sm" tone="muted">
        {label}
      </Text>
      <Text as="dd" size="sm" align="end">
        {value}
      </Text>
    </Stack>
  );
}
