import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { Reveal } from "@/ui/motion/reveal";
import { layout } from "@/ui/tokens/layout.stylex";
import { space } from "@/ui/tokens/space.stylex";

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

const styles = stylex.create({
  root: {
    position: "relative",
    pointerEvents: "none",
    display: "flex",
    alignItems: "center",
    flexGrow: 1,
    width: "100%",
    maxWidth: `calc(${layout.contentMax} + 2 * ${layout.gutter})`,
    marginInline: "auto",
    paddingInline: layout.gutter,
    paddingBlock: space.section,
  },
  column: { maxWidth: 520, pointerEvents: "none" },
});
