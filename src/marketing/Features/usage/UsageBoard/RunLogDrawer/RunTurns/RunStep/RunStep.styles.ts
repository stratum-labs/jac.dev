import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";

/** A step stays on one line, and may shrink past its detail; its check keeps its size, in the accent. */
export const styles = stylex.create({
  step: { whiteSpace: "nowrap", minWidth: 0 },
  check: { flexShrink: 0, color: color.accent },
});
