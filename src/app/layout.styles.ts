import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { fontFamily } from "@/ui/tokens/typography.stylex";

/** The page's ground: the canvas, in ink, in the sans face, so everything under it inherits them. */
export const styles = stylex.create({
  body: {
    backgroundColor: color.canvas,
    color: color.ink,
    fontFamily: fontFamily.sans,
  },
});
