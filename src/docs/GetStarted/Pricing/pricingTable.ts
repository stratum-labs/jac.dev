import { pricing } from "@/billing/pricing";
import { toolPrice } from "@/billing/toolPrice";
import { markdownTable } from "@/docs/md/snippets/tables/markdownTable";

/** What bills, from billing, as a Markdown table (`{{pricing}}`): the SDK free, then each hosted tool's price and what a call includes. */
export function pricingTable(): string {
  const { selfHosted } = pricing;
  return markdownTable(
    ["What", "Price", "Includes"],
    [
      [selfHosted.name, selfHosted.price, selfHosted.includes.join("; ")],
      ...pricing.products.map((product) => [`\`${product.tool}()\``, toolPrice(product).line, product.includes.join("; ")]),
    ],
  );
}
