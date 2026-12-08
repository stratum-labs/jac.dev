import type { Product } from "@/billing/pricing";
import { toolPrice } from "@/billing/toolPrice";
import { PlanCard } from "@/marketing/Pricing/PlanCard/PlanCard";
import { pricingCopy } from "@/marketing/Pricing/pricingCopy";
import { routes } from "@/site/routes";
import { Badge } from "@/ui/primitives/Badge/Badge";

/** One hosted tool: its headline rate and what a call gets you. */
export function ProductCard({ product }: { product: Product }) {
  const { tool } = pricingCopy;
  const price = toolPrice(product);
  return (
    <PlanCard
      name={product.name}
      badge={product.from ? <Badge>{tool.badge}</Badge> : undefined}
      prefix={product.from ? tool.prefix : undefined}
      price={price.amount}
      unit={price.per}
      billing={tool.billing}
      action={{ label: tool.action, href: routes.signup }}
      includes={product.includes}
    />
  );
}
