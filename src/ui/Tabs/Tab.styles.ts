import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { duration, easing } from "@/ui/tokens/motion.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

const base = stylex.create({
  root: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xxs,
    height: 26,
    paddingInline: space.sm,
    borderRadius: radius.pill,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    whiteSpace: "nowrap",
    transitionProperty: "background-color, color",
    transitionDuration: duration.fast,
    transitionTimingFunction: easing.standard,
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
  },
});

const toneStyles = stylex.create({
  default: { color: { default: color.inkMuted, ":hover": color.ink } },
  cells: {
    height: "100%",
    gap: space.xs,
    paddingInline: { default: space.md, [media.sm]: space.lg },
    borderRadius: 0,
    borderInlineEndWidth: 1,
    borderInlineEndStyle: "solid",
    borderInlineEndColor: color.line,
    backgroundColor: color.surface,
    color: { default: color.inkSubtle, ":hover": color.ink },
  },
});

const selectedStyles = stylex.create({
  default: { backgroundColor: color.canvas, color: color.ink, boxShadow: `0 0 0 1px ${color.line}` },
  cells: { backgroundColor: color.canvas, color: color.ink },
});

/** What `Tab` draws with: `base`, always; `tone`, the map that types its prop; and `selected`, laid over the tone's look, per tone, while it's the tab chosen. */
export const styles = { base, tone: toneStyles, selected: selectedStyles };
