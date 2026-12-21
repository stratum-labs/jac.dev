import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

/** What `MockCursor` draws with. */
export const styles = stylex.create({
  root: {
    position: "absolute",
    top: 0,
    left: 0,
    zIndex: 3,
    display: "flex",
    alignItems: "flex-start",
    pointerEvents: "none",
  },
  pointer: {
    fill: color.ink,
    stroke: color.canvas,
    strokeWidth: 1.2,
    strokeLinejoin: "round",
    transformOrigin: "0 0",
  },
  ripple: {
    position: "absolute",
    top: -12,
    left: -12,
    width: 24,
    height: 24,
    borderRadius: radius.pill,
    backgroundColor: color.accent,
  },
  label: {
    marginTop: 14,
    marginInlineStart: -2,
    paddingInline: space.xs,
    paddingBlock: 2,
    borderRadius: radius.pill,
    backgroundColor: color.inverse,
    color: color.inverseInk,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    whiteSpace: "nowrap",
  },
});
