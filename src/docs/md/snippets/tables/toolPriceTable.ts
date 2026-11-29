import type { Product } from "@/billing/pricing";
import { toolPrice } from "@/billing/toolPrice";
import { markdownTable } from "@/docs/md/snippets/tables/markdownTable";

/** One hosted tool's price and what a call includes, from billing, as a Markdown table for its own page (`{{price:search}}`). */
export function toolPriceTable(product: Product): string {
  return markdownTable(["Price", "Includes"], [[toolPrice(product).line, product.includes.join("; ")]]);
}
