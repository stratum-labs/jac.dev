import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { fontFamily, fontSize, fontWeight, letterSpacing, lineHeight } from "@/ui/tokens/typography.stylex";

const base = stylex.create({
  mono: { fontFamily: fontFamily.mono, fontFeatureSettings: '"liga" 0' },
  caps: { textTransform: "uppercase", letterSpacing: letterSpacing.wide },
  truncate: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  nowrap: { whiteSpace: "nowrap" },
  pre: { whiteSpace: "pre" },
  struck: { textDecorationLine: "line-through", opacity: 0.7 },
});

const sizeStyles = stylex.create({
  xs: { fontSize: fontSize.xs, lineHeight: lineHeight.normal },
  sm: { fontSize: fontSize.sm, lineHeight: lineHeight.normal },
  md: { fontSize: fontSize.md, lineHeight: lineHeight.normal },
  lg: { fontSize: fontSize.lg, lineHeight: lineHeight.relaxed },
});

const toneStyles = stylex.create({
  ink: { color: color.ink },
  muted: { color: color.inkMuted },
  subtle: { color: color.inkSubtle },
  accent: { color: color.accent },
  negative: { color: color.negative },
  caution: { color: color.caution },
  inverse: { color: color.inverseInk },
});

const weightStyles = stylex.create({
  regular: { fontWeight: fontWeight.regular },
  medium: { fontWeight: fontWeight.medium },
  semibold: { fontWeight: fontWeight.semibold },
  bold: { fontWeight: fontWeight.bold },
});

const clampStyles = stylex.create({
  2: { display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: 2, overflow: "hidden" },
  3: { display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: 3, overflow: "hidden" },
});

const alignStyles = stylex.create({
  start: { textAlign: "start" },
  center: { textAlign: "center" },
  end: { textAlign: "end" },
});

const leadingStyles = stylex.create({
  tight: { lineHeight: lineHeight.tight },
  normal: { lineHeight: lineHeight.normal },
  relaxed: { lineHeight: lineHeight.relaxed },
  inherit: { lineHeight: "inherit" },
});

/** What `Text` draws with: `base`, always, then a map per prop it takes (`size`, `tone`, `weight`, `clamp`, `align`, `leading`), which types that prop. */
export const styles = { base, size: sizeStyles, tone: toneStyles, weight: weightStyles, clamp: clampStyles, align: alignStyles, leading: leadingStyles };
