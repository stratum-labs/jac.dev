import type { ReactNode } from "react";

import { FeatureCard } from "@/marketing/Features/FeatureCard/FeatureCard";
import { styles } from "@/marketing/Features/FeatureGrid.styles";
import { featureCopy } from "@/marketing/Features/featureCopy";
import { Reveal } from "@/ui/motion/Reveal";
import { Box } from "@/ui/primitives/Box/Box";

type FeatureId = (typeof featureCopy.cards)[number]["id"];

/** The capabilities in a 2×2 grid of panels, each with its visual breaking out of its top. */
export function FeatureGrid({ visuals }: { visuals: Record<FeatureId, ReactNode> }) {
  return (
    <Box xstyle={styles.grid}>
      {featureCopy.cards.map((card, index) => (
        <Reveal key={card.id} delay={0.06 * (index % 2)} xstyle={styles.cell}>
          <FeatureCard id={card.anchor} title={card.title} lead={card.lead}>
            {visuals[card.id]}
          </FeatureCard>
        </Reveal>
      ))}
    </Box>
  );
}
