import type { Product } from "@/billing/pricing";

/** A hosted tool's price, as the site writes it, so every place shows it alike. */
export type ToolPrice = {
  /** Per thousand calls: "$5". */
  amount: string;
  /** What the amount is per: "/ 1k requests". */
  per: string;
  /** One call's share: "$0.005". */
  perCall: string;
  /** The whole, on one line, "From" first where it's the lowest of several rates: "From $5 / 1k requests". */
  line: string;
};

/** A hosted tool's price from billing, written out in each of the shapes the site shows it. */
export function toolPrice(product: Product): ToolPrice {
  const amount = `$${product.perThousand}`;
  const per = `/ 1k ${product.unit}`;
  return { amount, per, perCall: `$${(product.perThousand / 1000).toFixed(3)}`, line: `${product.from ? "From " : ""}${amount} ${per}` };
}
