import type { Product } from "@/billing/pricing";
import { overviewCopy } from "@/docs/DocsOverview/overviewCopy";

/** A hosted tool's price per thousand calls, in its unit, from billing: "$1 / 1k pages", or "From $5 / 1k requests" where it starts there. */
export function toolPrice(product: Product): string {
  return `${product.from ? `${overviewCopy.tools.from} ` : ""}$${product.perThousand} / 1k ${product.unit}`;
}
