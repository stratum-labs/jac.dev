import { styles } from "@/marketing/Pricing/PlanCard/PriceLine.styles";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** A price, large, between a small prefix ("from") and its unit, on one baseline. */
export function PriceLine({ prefix, price, unit }: { prefix?: string; price: string; unit?: string }) {
  return (
    <Stack direction="row" align="baseline" gap="xxs" wrap>
      {prefix && (
        <Text as="span" size="sm" tone="muted">
          {prefix}
        </Text>
      )}
      <Text as="span" tone="ink" weight="medium" xstyle={styles.amount}>
        {price}
      </Text>
      {unit && (
        <Text as="span" size="sm" tone="muted">
          {unit}
        </Text>
      )}
    </Stack>
  );
}
