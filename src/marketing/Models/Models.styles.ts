import * as stylex from "@stylexjs/stylex";

import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The copy over the desk on a phone; beside it once there is room, the desk a little the wider. */
export const styles = stylex.create({
  grid: {
    display: "grid",
    alignItems: "center",
    gap: { default: space.xxl, [media.md]: space.xxxl },
    gridTemplateColumns: { default: "minmax(0, 1fr)", [media.md]: "minmax(0, 5fr) minmax(0, 6fr)" },
  },
});
