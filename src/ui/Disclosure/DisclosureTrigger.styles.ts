import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { duration, easing } from "@/ui/tokens/motion.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

/** What `DisclosureTrigger` draws with. */
export const styles = stylex.create({
  button: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.lg,
    width: "100%",
    paddingBlock: space.lg,
    color: color.ink,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium,
    textAlign: "start",
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
    outlineOffset: 4,
  },
  icon: {
    flexShrink: 0,
    color: color.inkMuted,
    transitionProperty: "transform",
    transitionDuration: duration.base,
    transitionTimingFunction: easing.standard,
  },
  iconOpen: { transform: "rotate(45deg)" },
});
