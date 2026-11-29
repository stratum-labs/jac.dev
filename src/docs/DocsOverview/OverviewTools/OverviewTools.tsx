import { OverviewSectionHead } from "@/docs/DocsOverview/OverviewSectionHead";
import { styles } from "@/docs/DocsOverview/OverviewTools/OverviewTools.styles";
import { OverviewToolCard } from "@/docs/DocsOverview/OverviewTools/OverviewToolCard";
import { overviewCopy } from "@/docs/DocsOverview/overviewCopy";
import { pricing } from "@/billing/pricing";
import { Box } from "@/ui/primitives/Box/Box";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** The hosted tools, a card each, priced from billing. */
export function OverviewTools() {
  return (
    <Stack as="section" aria-labelledby="hosted-tools" gap="lg">
      <OverviewSectionHead id="hosted-tools" title={overviewCopy.tools.title} lead={overviewCopy.tools.lead} />
      <Box xstyle={styles.grid}>
        {pricing.products.map((product) => (
          <OverviewToolCard key={product.id} product={product} />
        ))}
      </Box>
    </Stack>
  );
}
