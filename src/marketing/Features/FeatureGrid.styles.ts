import * as stylex from "@stylexjs/stylex";

import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** One column of cards on a phone, two once there is room. */
export const styles = stylex.create({
  grid: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1fr)", [media.md]: "repeat(2, minmax(0, 1fr))" },
    gap: space.lg,
  },
  cell: { minWidth: 0 },
});
