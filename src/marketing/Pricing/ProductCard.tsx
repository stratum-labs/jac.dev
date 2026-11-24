import type { Product } from "@/billing/pricing";
import { PlanCard } from "@/marketing/Pricing/PlanCard/PlanCard";
import { routes } from "@/site/routes";
import { Badge } from "@/ui/primitives/Badge/Badge";

/** One hosted tool: its headline rate and what a call gets you. */
export function ProductCard({ product }: { product: Product }) {
  return (
    <PlanCard
      name={product.name}
      badge={product.from ? <Badge>Most used</Badge> : undefined}
      prefix={product.from ? "from" : undefined}
      price={`$${product.perThousand}`}
      unit={`/ 1k ${product.unit}`}
      billing="Billed per call to your API key"
      action={{ label: "Get API key", href: routes.signup }}
      includes={product.includes}
    />
  );
}
