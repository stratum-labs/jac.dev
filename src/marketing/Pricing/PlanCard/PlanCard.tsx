import type { ReactNode } from "react";

import { PlanHead } from "@/marketing/Pricing/PlanCard/PlanHead";
import { PlanIncludes } from "@/marketing/Pricing/PlanCard/PlanIncludes";
import { PlanPrice } from "@/marketing/Pricing/PlanCard/PlanPrice";
import { pricingCopy } from "@/marketing/Pricing/pricingCopy";
import { Button } from "@/ui/primitives/Button/Button";
import { Stack } from "@/ui/primitives/Stack/Stack";

type PlanCardProps = {
  name: string;
  badge?: ReactNode;
  /** Small label before the price, e.g. "from". */
  prefix?: string;
  price: string;
  unit?: string;
  /** How it bills, under the price. */
  billing: string;
  action: { label: string; href: string };
  includes: ReadonlyArray<string>;
};

/** Name, price, how it bills, one action, then what you get, on a panel as tall as its row. */
export function PlanCard({ name, badge, prefix, price, unit, billing, action, includes }: PlanCardProps) {
  return (
    <Stack gap="lg" padding="lg" radius="xl" border="line" fill="surface" height="full">
      <PlanHead name={name} badge={badge} />
      <PlanPrice prefix={prefix} price={price} unit={unit} billing={billing} />
      <Button href={action.href} block>
        {action.label}
      </Button>
      {includes.length > 0 && <PlanIncludes title={pricingCopy.includes} items={includes} />}
    </Stack>
  );
}
