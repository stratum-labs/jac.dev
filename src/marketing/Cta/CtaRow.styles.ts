import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { duration } from "@/ui/tokens/motion.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

/**
 * A card-wide row on the panel's surface. As a link, the whole row lifts to
 * the raised surface on hover and takes the focus ring.
 */
export const styles = stylex.create({
  row: {
    display: "flex",
    alignItems: "center",
    gap: space.md,
    minHeight: 80,
    paddingInline: space.lg,
    paddingBlock: space.md,
    borderRadius: radius.xl,
    color: color.ink,
    backgroundColor: color.surface,
    transitionProperty: "background-color",
    transitionDuration: duration.fast,
  },
  link: {
    backgroundColor: { default: color.surface, ":hover": color.surfaceRaised },
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
    outlineOffset: 2,
  },
  trailing: { display: "grid", placeItems: "center" },
});
