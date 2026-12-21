import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { duration, easing } from "@/ui/tokens/motion.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

/** What `CommandTrigger` draws with. */
export const styles = stylex.create({
  trigger: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xs,
    height: 32,
    minWidth: { default: 32, [media.sm]: 200 },
    paddingInline: { default: space.xs, [media.sm]: space.sm },
    // The keycap sits as far in from the end as from the top and bottom: (32 − 2 × 1 border − 20) / 2.
    paddingInlineEnd: { default: space.xs, [media.sm]: 5 },
    justifyContent: { default: "center", [media.sm]: "flex-start" },
    borderRadius: radius.pill,
    borderWidth: 1,
    borderStyle: "solid",
    // On a phone the field's outline and fill drop away, leaving the icon; its 1px border stays, unseen, so the box keeps its size.
    borderColor: { default: "transparent", [media.sm]: { default: color.line, ":hover": color.lineStrong } },
    backgroundColor: { default: "transparent", [media.sm]: color.surface },
    color: { default: color.inkMuted, ":hover": color.ink },
    fontFamily: fontFamily.sans,
    fontSize: fontSize.sm,
    cursor: "pointer",
    transitionProperty: "border-color, color",
    transitionDuration: duration.fast,
    transitionTimingFunction: easing.standard,
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
    outlineOffset: 2,
  },
  icon: { flexShrink: 0, width: { default: 18, [media.sm]: 14 }, height: { default: 18, [media.sm]: 14 } },
  wide: { display: { default: "none", [media.sm]: "inline-flex" } },
  shortcut: { marginInlineStart: "auto" },
});
