import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { FeatureCaption } from "@/marketing/features/feature-caption";
import { FeatureStage } from "@/marketing/features/feature-stage";
import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";

type FeatureCardProps = {
  title: ReactNode;
  lead: ReactNode;
  /** The visual: an app window that rises out of the card's top edge and runs off the stage's foot into the copy. */
  children: ReactNode;
};

/**
 * How far a card's visual rises above the card. The card keeps that much room
 * above itself, so cards stack without visuals running into the row above.
 */
const PEEK = 64;

/** A warm panel with a live visual breaking out of its top and the copy at the bottom. */
export function FeatureCard({ title, lead, children }: FeatureCardProps) {
  return (
    <article {...stylex.props(styles.root)}>
      <FeatureStage xstyle={styles.stage}>{children}</FeatureStage>
      <FeatureCaption title={title} lead={lead} />
    </article>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    height: `calc(100% - ${PEEK}px)`,
    marginTop: PEEK,
    borderRadius: radius.xl,
    backgroundColor: color.surface,
  },
  stage: { marginTop: -PEEK },
});
