import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";

const blink = stylex.keyframes({
  "0%, 49%": { opacity: 1 },
  "50%, 100%": { opacity: 0 },
});

/** A block caret a character wide, sitting on the line's baseline, blinking once a second. */
export const styles = stylex.create({
  caret: {
    display: "inline-block",
    width: "0.55em",
    height: "1.1em",
    marginInlineStart: 2,
    verticalAlign: "text-bottom",
    backgroundColor: color.accent,
    animationName: blink,
    animationDuration: "1s",
    animationIterationCount: "infinite",
  },
});
