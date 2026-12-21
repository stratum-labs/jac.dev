import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { duration } from "@/ui/tokens/motion.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

const base = stylex.create({
  root: {
    transitionProperty: "color",
    transitionDuration: duration.fast,
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
    outlineOffset: 4,
  },
  row: { display: "inline-flex", alignItems: "center" },
});

const toneStyles = stylex.create({
  quiet: { color: { default: color.inkMuted, ":hover": color.ink } },
  ink: { color: color.ink },
  underlined: { color: color.ink, textDecorationLine: "underline", textDecorationColor: color.lineStrong, textUnderlineOffset: 3 },
});

const sizeStyles = stylex.create({
  sm: { fontSize: fontSize.sm },
  md: { fontSize: fontSize.md },
});

const weightStyles = stylex.create({
  medium: { fontWeight: fontWeight.medium },
});

const shapeStyles = stylex.create({
  pill: { display: "inline-flex", alignItems: "center", height: 32, paddingInline: space.sm, whiteSpace: "nowrap", borderRadius: radius.pill, outlineOffset: 0 },
});

const gapStyles = stylex.create({
  xs: { gap: space.xs },
  sm: { gap: space.sm },
});

/** What `TextLink` draws with: `base`, always, then a map per prop it takes (`tone`, `size`, `weight`, `shape`, `gap`), which types that prop. */
export const styles = { base, tone: toneStyles, size: sizeStyles, weight: weightStyles, shape: shapeStyles, gap: gapStyles };
