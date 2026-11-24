import * as stylex from "@stylexjs/stylex";

import { Stack } from "@/ui/primitives/stack/stack";
import { Text } from "@/ui/primitives/text/text";
import { color } from "@/ui/tokens/color.stylex";
import { fontSize, fontWeight, letterSpacing } from "@/ui/tokens/typography.stylex";

/** A price, large, between a small prefix ("from") and its unit, on one baseline. */
export function PriceLine({ prefix, price, unit }: { prefix?: string; price: string; unit?: string }) {
  return (
    <Stack direction="row" align="baseline" gap="xxs" wrap>
      {prefix && (
        <Text as="span" size="sm" tone="muted">
          {prefix}
        </Text>
      )}
      <span {...stylex.props(styles.amount)}>{price}</span>
      {unit && (
        <Text as="span" size="sm" tone="muted">
          {unit}
        </Text>
      )}
    </Stack>
  );
}

const styles = stylex.create({
  amount: {
    color: color.ink,
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.medium,
    letterSpacing: letterSpacing.tight,
    lineHeight: 1,
  },
});
