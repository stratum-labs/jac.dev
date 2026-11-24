import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { FeatureCard } from "@/marketing/features/feature-card";
import { featureCopy } from "@/marketing/features/feature-copy";
import { Reveal } from "@/ui/motion/reveal";
import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

type FeatureId = (typeof featureCopy.cards)[number]["id"];

/** The capabilities in a 2×2 grid of panels, each with its visual breaking out of its top. */
export function FeatureGrid({
  visuals,
}: {
  visuals: Record<FeatureId, ReactNode>;
}) {
  return (
    <div {...stylex.props(styles.grid)}>
      {featureCopy.cards.map((card, index) => (
        <Reveal key={card.id} delay={0.06 * (index % 2)} xstyle={styles.cell}>
          <FeatureCard title={card.title} lead={card.lead}>
            {visuals[card.id]}
          </FeatureCard>
        </Reveal>
      ))}
    </div>
  );
}

const styles = stylex.create({
  grid: {
    display: "grid",
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      [media.md]: "repeat(2, minmax(0, 1fr))",
    },
    gap: space.lg,
  },
  cell: { minWidth: 0 },
});
