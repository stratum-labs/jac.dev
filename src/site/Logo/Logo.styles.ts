import * as stylex from "@stylexjs/stylex";

import { fontFamily, fontSize, fontWeight, letterSpacing } from "@/ui/tokens/typography.stylex";

/** The wordmark: the product's name, set in the mono face as the brand's type. */
export const styles = stylex.create({
  word: {
    fontFamily: fontFamily.mono,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    letterSpacing: letterSpacing.snug,
  },
});
