import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { layout } from "@/ui/tokens/layout.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { duration, easing } from "@/ui/tokens/motion.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** What `NavMenu` draws with. */
export const styles = stylex.create({
  trigger: {
    display: { default: "inline-flex", [media.md]: "none" },
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    color: { default: color.inkMuted, ":hover": color.ink },
    cursor: "pointer",
    transitionProperty: "color",
    transitionDuration: duration.fast,
    transitionTimingFunction: easing.standard,
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
    outlineOffset: 2,
  },
  // The panel holds still; its list scrolls.
  links: {
    flexGrow: 1,
    minHeight: 0,
    overflowY: "auto",
    overscrollBehavior: "contain",
    paddingBlock: space.lg,
    paddingInline: layout.gutter,
  },
});
