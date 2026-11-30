import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";

/** The head may shrink past the agent's name; the close keeps its size, quiet. */
export const styles = stylex.create({
  head: { minWidth: 0 },
  close: { flexShrink: 0, color: color.inkSubtle },
});
