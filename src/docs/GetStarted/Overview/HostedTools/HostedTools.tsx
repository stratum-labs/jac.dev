import { SectionHead } from "@/docs/GetStarted/Overview/SectionHead";
import { styles } from "@/docs/GetStarted/Overview/HostedTools/HostedTools.styles";
import { ToolCard } from "@/docs/GetStarted/Overview/HostedTools/ToolCard";
import { overviewCopy } from "@/docs/GetStarted/Overview/overviewCopy";
import { pricing } from "@/billing/pricing";
import { Box } from "@/ui/primitives/Box/Box";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** The hosted tools, a card each, priced from billing. */
export function HostedTools() {
  return (
    <Stack as="section" aria-labelledby="hosted-tools" gap="lg">
      <SectionHead id="hosted-tools" title={overviewCopy.tools.title} lead={overviewCopy.tools.lead} />
      <Box xstyle={styles.grid}>
        {pricing.products.map((product) => (
          <ToolCard key={product.id} product={product} />
        ))}
      </Box>
    </Stack>
  );
}
