import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { FigureCopy } from "@/ui/primitives/FigureSection/FigureCopy";
import { styles } from "@/ui/primitives/FigureSection/FigureSection.styles";
import { FigureStage } from "@/ui/primitives/FigureSection/FigureStage";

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
