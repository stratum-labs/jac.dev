import type { ReactNode } from "react";

import { styles } from "@/marketing/Features/FeatureCard/FeatureCard.styles";
import { FeatureCaption } from "@/marketing/Features/FeatureCard/FeatureCaption";
import { FeatureStage } from "@/marketing/Features/FeatureCard/FeatureStage";
import { Stack } from "@/ui/primitives/Stack/Stack";

type FeatureCardProps = {
  /** Its anchor, for links straight to it. */
  id: string;
  title: ReactNode;
  lead: ReactNode;
  /** The visual: an app window that rises out of the card's top edge and runs off the stage's foot into the copy. */
  children: ReactNode;
};

/** A warm panel with a live visual breaking out of its top and the copy at the bottom. */
export function FeatureCard({ id, title, lead, children }: FeatureCardProps) {
  return (
    <Stack as="article" id={id} gap="none" radius="xl" fill="surface" xstyle={styles.card}>
      <FeatureStage xstyle={styles.stage}>{children}</FeatureStage>
      <FeatureCaption title={title} lead={lead} />
    </Stack>
  );
}
