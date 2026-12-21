import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { duration } from "@/ui/tokens/motion.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontSize } from "@/ui/tokens/typography.stylex";

/** What `CopyButton` draws with. */
export const styles = stylex.create({
  root: {
    display: "grid",
    placeItems: "center",
    width: 28,
    height: 28,
    borderRadius: radius.sm,
    color: { default: color.inkMuted, ":hover": color.ink },
    backgroundColor: { default: "transparent", ":hover": color.surfaceRaised },
    transitionProperty: "background-color, color",
    transitionDuration: duration.fast,
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
  },
  labelled: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xxs,
    width: "auto",
    paddingInline: space.xs,
    fontSize: fontSize.sm,
  },
});
