import type { ReactNode } from "react";
import type * as stylex from "@stylexjs/stylex";

import { styles } from "@/marketing/Features/FeatureCard/FeatureStage.styles";
import { Box } from "@/ui/primitives/Box/Box";

/** The top of a feature card, where its visual stands: free to rise above the card, sinking at the foot into the card's colour. */
export function FeatureStage({ children, xstyle }: { children: ReactNode; xstyle?: stylex.StyleXStyles }) {
  return (
    <Box position="relative" xstyle={[styles.stage, xstyle]}>
      <Box position="relative" xstyle={styles.visual}>
        {children}
      </Box>
      <Box aria-hidden fill="surface" pointer="none" xstyle={styles.fade} />
    </Box>
  );
}
