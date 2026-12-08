import type { Product } from "@/billing/pricing";

/** A hosted tool's price, as the site writes it, so every place shows it alike. */
export type ToolPrice = {
  /** Per thousand calls: "$5", or "$2.50" when it isn't whole dollars. */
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
  const amount = dollars(product.perThousand, Number.isInteger(product.perThousand) ? 0 : 2);
  const per = `/ 1k ${product.unit}`;
  return { amount, per, perCall: dollars(product.perThousand / 1000, 3), line: `${product.from ? "From " : ""}${amount} ${per}` };
}

/** `value` in US dollars with at least `places` decimal places, and as many more as it takes to be exact: $0.005, $0.0025. */
function dollars(value: number, places: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: places, maximumFractionDigits: 6 }).format(value);
}
