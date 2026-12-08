import * as stylex from "@stylexjs/stylex";

import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** Two columns on a phone, three in a row of their own widths once there is room. */
export const styles = stylex.create({
  grid: {
    display: "grid",
    gap: { default: space.xl, [media.md]: space.xxxl },
    gridTemplateColumns: { default: "repeat(2, minmax(0, 1fr))", [media.sm]: "repeat(3, auto)" },
  },
});
