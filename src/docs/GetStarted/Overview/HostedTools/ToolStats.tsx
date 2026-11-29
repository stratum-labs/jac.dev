import type { Product } from "@/billing/pricing";
import { toolPrice } from "@/billing/toolPrice";
import { Stat } from "@/docs/GetStarted/Overview/HostedTools/Stat";
import { overviewCopy } from "@/docs/GetStarted/Overview/overviewCopy";
import { Stack } from "@/ui/primitives/Stack/Stack";

type ToolStatsProps = {
  product: Product;
  /** What its card says it returns and how its step reads, after its price. */
  stats: ReadonlyArray<{ label: string; value: string }>;
};

/** A hosted tool's facts on its card: its price from billing, then what it returns and how its step reads. */
export function ToolStats({ product, stats }: ToolStatsProps) {
  return (
    <Stack as="dl" gap="none" grow>
      <Stat label={overviewCopy.tools.price} value={toolPrice(product).line} />
      {stats.map((stat) => (
        <Stat key={stat.label} label={stat.label} value={stat.value} />
      ))}
    </Stack>
  );
}
