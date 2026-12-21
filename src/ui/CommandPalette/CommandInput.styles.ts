import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { duration, easing } from "@/ui/tokens/motion.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

/** What `CommandInput` draws with. */
export const styles = stylex.create({
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: "100%",
    borderWidth: 0,
    backgroundColor: "transparent",
    color: color.ink,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.lg,
    outline: "none",
    "::placeholder": { color: color.inkSubtle },
  },
  // Hidden from sight from `media.md`, as <VisuallyHidden> hides, where there's a keyboard's Esc and room to click beside the panel.
  close: {
    display: "inline-flex",
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    position: { default: "static", [media.md]: "absolute" },
    width: { default: 32, [media.md]: 1 },
    height: { default: 32, [media.md]: 1 },
    overflow: "hidden",
    clipPath: { default: "none", [media.md]: "inset(50%)" },
    borderRadius: radius.pill,
    color: { default: color.inkMuted, ":hover": color.ink },
    cursor: "pointer",
    transitionProperty: "color",
    transitionDuration: duration.fast,
    transitionTimingFunction: easing.standard,
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
  },
});
