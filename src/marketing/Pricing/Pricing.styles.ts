import * as stylex from "@stylexjs/stylex";

import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** One card a row on a phone, two on a tablet, all four once there is room. */
export const styles = stylex.create({
  cards: {
    display: "grid",
    gap: space.sm,
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      [media.sm]: "repeat(2, minmax(0, 1fr))",
      [media.lg]: "repeat(4, minmax(0, 1fr))",
    },
  },
});
