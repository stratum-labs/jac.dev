import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";

const pulse = stylex.keyframes({
  "0%": { transform: "scale(1)", opacity: 1 },
  "70%": { transform: "scale(2.4)", opacity: 0 },
  "100%": { transform: "scale(2.4)", opacity: 0 },
});

/** A ring swells out of the dot and fades while the event runs; once done, the dot deepens. */
export const styles = stylex.create({
  done: { backgroundColor: color.accentDeep },
  ring: {
    position: "absolute",
    width: 6,
    height: 6,
    borderRadius: "50%",
    backgroundColor: color.accent,
    animationName: pulse,
    animationDuration: "1.4s",
    animationIterationCount: "infinite",
    animationTimingFunction: "ease-out",
  },
});
