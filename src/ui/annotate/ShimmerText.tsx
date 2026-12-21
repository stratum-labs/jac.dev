import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/annotate/ShimmerText.styles";

type ShimmerTextProps = {
  children: ReactNode;
  /** The colour the text is in, which the band brightens to: the ink of the surface it sits on. */
  ink: keyof typeof styles.ink;
};

/**
 * Text with a band of light sweeping across it, over and over, for a label
 * that is at work: the text rests at the ink let partway through to the
 * surface behind it, and the band brings it up to full ink.
 */
export function ShimmerText({ children, ink }: ShimmerTextProps) {
  return <span {...stylex.props(styles.base.root, styles.ink[ink])}>{children}</span>;
}
