import * as stylex from "@stylexjs/stylex";

import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The two providers stacked, side by side on a wide screen. */
export const styles = stylex.create({
  providers: {
    display: "grid",
    gap: space.xs,
    gridTemplateColumns: { default: "minmax(0, 1fr)", [media.lg]: "repeat(2, minmax(0, 1fr))" },
  },
});
