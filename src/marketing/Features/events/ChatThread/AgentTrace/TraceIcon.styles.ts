import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";

const spin = stylex.keyframes({ to: { transform: "rotate(360deg)" } });

/** A running step's spinner turns in the accent; the icon box holds its mark's line. */
export const styles = stylex.create({
  mark: { display: "grid" },
  spin: {
    color: color.accent,
    animationName: spin,
    animationDuration: "0.9s",
    animationTimingFunction: "linear",
    animationIterationCount: "infinite",
  },
});
