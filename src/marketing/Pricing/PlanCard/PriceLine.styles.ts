import * as stylex from "@stylexjs/stylex";

import { fontSize, letterSpacing } from "@/ui/tokens/typography.stylex";

/** The figure itself: large, set solid and tracked in tight, as numbers on a price card are. */
export const styles = stylex.create({
  amount: { fontSize: fontSize.xxl, letterSpacing: letterSpacing.tight, lineHeight: 1 },
});
