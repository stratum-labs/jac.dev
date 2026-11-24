import { PriceLine } from "@/marketing/Pricing/PlanCard/PriceLine";
import { Text } from "@/ui/primitives/Text/Text";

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
      <Text size="sm" tone="subtle" marginTop="xs">
        {billing}
      </Text>
    </div>
  );
}
