import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { Reveal } from "@/ui/motion/Reveal";
import { styles } from "@/ui/primitives/FigureSection/FigureStage.styles";

/**
 * Where a figure section's figure stands, fading in: centred to the right,
 * behind the copy's row, on wide screens, and below the copy on narrow ones.
 * Only the figure takes the pointer; the rest of the stage lets clicks through.
 */
export function FigureStage({ children }: { children: ReactNode }) {
  return (
    <div {...stylex.props(styles.root)}>
      {/* Positioned by this wrapper: Reveal animates its own transform. */}
      <div {...stylex.props(styles.frame)}>
        <Reveal delay={0.1} offset={0}>
          {children}
        </Reveal>
      </div>
    </div>
  );
}
