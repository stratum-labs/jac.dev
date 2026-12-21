import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { fontFamily, fontSize, fontWeight, letterSpacing, lineHeight } from "@/ui/tokens/typography.stylex";

const base = stylex.create({
  root: {
    color: color.ink,
    fontFamily: fontFamily.sans,
    fontWeight: fontWeight.medium,
  },
});

const sizeStyles = stylex.create({
  hero: {
    fontSize: fontSize.hero,
    lineHeight: lineHeight.tight,
    letterSpacing: letterSpacing.tight,
  },
  display: {
    fontSize: fontSize.display,
    lineHeight: lineHeight.tight,
    letterSpacing: letterSpacing.tight,
  },
  xl: { fontSize: fontSize.xxl, lineHeight: lineHeight.tight, letterSpacing: letterSpacing.tight },
  lg: { fontSize: fontSize.xl, lineHeight: lineHeight.snug, letterSpacing: letterSpacing.snug },
  md: { fontSize: fontSize.lg, lineHeight: lineHeight.snug, letterSpacing: letterSpacing.snug },
  sm: { fontSize: fontSize.md, lineHeight: lineHeight.snug },
});

/** What `Heading` draws with: `base`, always, then a map per prop it takes (`size`), which types that prop. */
export const styles = { base, size: sizeStyles };
