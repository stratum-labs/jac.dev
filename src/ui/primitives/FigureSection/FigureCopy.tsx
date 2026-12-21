import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { Reveal } from "@/ui/motion/Reveal";
import { styles } from "@/ui/primitives/FigureSection/FigureCopy.styles";

/**
 * A figure section's copy column, on the page's content grid, fading in. It
 * spans the section over the figure but lets the pointer through, so only
 * what's drawn in it (given `pointerEvents: "auto"`) takes it.
 */
export function FigureCopy({ children }: { children: ReactNode }) {
  return (
    <div {...stylex.props(styles.root)}>
      <Reveal>
        <div {...stylex.props(styles.column)}>{children}</div>
      </Reveal>
    </div>
  );
}
