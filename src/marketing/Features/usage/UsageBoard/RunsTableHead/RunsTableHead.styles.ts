import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The head is ruled off from the chart above, its columns wider apart than a head's own; the customer's takes the room left. */
export const styles = stylex.create({
  head: { gap: space.sm, borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: color.line },
  customer: { flexGrow: 1 },
});
