import * as stylex from "@stylexjs/stylex";

import { PriceLine } from "@/marketing/pricing/price-line";
import { Text } from "@/ui/primitives/text/text";
import { space } from "@/ui/tokens/space.stylex";

type PlanPriceProps = {
  /** Small label before the price, e.g. "from". */
  prefix?: string;
  price: string;
  unit?: string;
  /** How it bills, under the price. */
  billing: string;
};

/** A plan's price, large, between its prefix and unit, over how it bills. */
export function PlanPrice({ prefix, price, unit, billing }: PlanPriceProps) {
  return (
    <div>
      <PriceLine prefix={prefix} price={price} unit={unit} />
      <Text size="sm" tone="subtle" xstyle={styles.billing}>
        {billing}
      </Text>
    </div>
  );
}

const styles = stylex.create({
  billing: { marginTop: space.xs },
});
