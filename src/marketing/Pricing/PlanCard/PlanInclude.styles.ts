import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";

/** The check sits on the first line's middle: nudged down to meet the text's x-height. */
export const styles = stylex.create({
  check: { flexShrink: 0, marginTop: 3, color: color.inkSubtle },
});
