import { pricing } from "@/billing/pricing";
import { toolPrice } from "@/billing/toolPrice";
import { overviewCopy } from "@/docs/GetStarted/Overview/overviewCopy";
import { markdownTable } from "@/docs/md/snippets/tables/markdownTable";

/** The hosted tools as a Markdown table (`{{hosted-tools}}`): each one's name, constructor, price from billing, and what it returns, as the overview's cards say. */
export function hostedToolsTable(): string {
  const rows = pricing.products.map((product) => {
    const card = overviewCopy.tools.cards[product.id as keyof typeof overviewCopy.tools.cards];
    return [card.title, `\`${product.tool}()\``, toolPrice(product).line, card.stats[0].value];
  });
  return markdownTable(["Tool", "Constructor", "Price", "Returns"], rows);
}
