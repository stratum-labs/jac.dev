import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { FigureCopy } from "@/ui/primitives/figure-section/figure-copy";
import { FigureStage } from "@/ui/primitives/figure-section/figure-stage";
import { media } from "@/ui/tokens/media.stylex";

type FigureSectionProps = {
  /** A large interactive picture: it takes the pointer, the rest of its stage lets clicks through. */
  figure: ReactNode;
  /**
   * The copy column. Its box lets the pointer through to the figure, which it
   * can overlap on narrower screens; give each thing drawn in it
   * `pointerEvents: "auto"` so only the text and buttons themselves take it.
   */
  children: ReactNode;
};

/**
 * A screen-tall opening section: copy on the left and a large figure to the
 * right, centred behind the copy's row on wide screens and below the copy on
 * narrow ones. Both fade in.
 */
export function FigureSection({ figure, children }: FigureSectionProps) {
  return (
    <section {...stylex.props(styles.root)}>
      <FigureStage>{figure}</FigureStage>
      <FigureCopy>{children}</FigureCopy>
    </section>
  );
}

const styles = stylex.create({
  root: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    minHeight: { default: null, [media.md]: "calc(100svh - 60px)" },
  },
});
