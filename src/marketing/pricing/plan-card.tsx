import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { PlanHead } from "@/marketing/pricing/plan-head";
import { PlanIncludes } from "@/marketing/pricing/plan-includes";
import { PlanPrice } from "@/marketing/pricing/plan-price";
import { pricingCopy } from "@/marketing/pricing/pricing-copy";
import { Button } from "@/ui/primitives/button/button";
import { Surface } from "@/ui/primitives/surface/surface";
import { space } from "@/ui/tokens/space.stylex";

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

/** Name, price, how it bills, one action, then what you get. */
export function PlanCard({ name, badge, prefix, price, unit, billing, action, includes }: PlanCardProps) {
  return (
    <Surface padding="lg" xstyle={styles.root}>
      <PlanHead name={name} badge={badge} />
      <PlanPrice prefix={prefix} price={price} unit={unit} billing={billing} />
      <Button href={action.href} xstyle={styles.action}>
        {action.label}
      </Button>
      {includes.length > 0 && <PlanIncludes title={pricingCopy.includes} items={includes} />}
    </Surface>
  );
}

const styles = stylex.create({
  root: { display: "flex", flexDirection: "column", gap: space.lg, height: "100%" },
  action: { width: "100%" },
});
