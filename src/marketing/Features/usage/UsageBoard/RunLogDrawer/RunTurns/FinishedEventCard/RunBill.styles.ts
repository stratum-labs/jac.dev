import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";

/** The bill is ruled off in the canvas colour, a cut through the event's wash. */
export const styles = stylex.create({
  bill: {
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: color.canvas,
  },
});
