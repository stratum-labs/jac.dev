import * as stylex from "@stylexjs/stylex";

import { Text } from "@/ui/primitives/text/text";
import { color } from "@/ui/tokens/color.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** What a run cost, and the customer it's billed to, ruled off under the run's totals. */
export function RunBill({ customer, costUsd }: { customer: string; costUsd: number }) {
  return (
    <div {...stylex.props(styles.root)}>
      <Text as="span" size="xs" tone="muted">
        Billed to {customer}
      </Text>
      <Text as="span" size="xs" weight="semibold" mono>
        ${costUsd.toFixed(4)}
      </Text>
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: space.xxs,
    paddingTop: space.xxs,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: color.canvas,
  },
});
