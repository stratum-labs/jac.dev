import * as stylex from "@stylexjs/stylex";

import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The pitch over the ways in on a phone, side by side once there is room. */
export const styles = stylex.create({
  grid: {
    display: "grid",
    alignItems: "center",
    gap: { default: space.xxl, [media.md]: space.xxxl },
    gridTemplateColumns: { default: "minmax(0, 1fr)", [media.md]: "repeat(2, minmax(0, 1fr))" },
  },
});
