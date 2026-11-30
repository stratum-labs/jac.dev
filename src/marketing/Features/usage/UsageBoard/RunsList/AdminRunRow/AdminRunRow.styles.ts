import * as stylex from "@stylexjs/stylex";

import { duration } from "@/ui/tokens/motion.stylex";
import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

/** A run's row: small mono type on one line, its wash fading as it stops being fresh. */
export const styles = stylex.create({
  row: {
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
    whiteSpace: "nowrap",
    transitionProperty: "background-color",
    transitionDuration: duration.slow,
  },
});
