import * as stylex from "@stylexjs/stylex";

import { space } from "@/ui/tokens/space.stylex";

const breathe = stylex.keyframes({
  "0%, 100%": { opacity: 1 },
  "50%": { opacity: 0.45 },
});

/** The label breathes while its step runs; the favicon sits a space after it, on the line's own height. */
export const styles = stylex.create({
  line: { lineHeight: "inherit" },
  breathing: { animationName: breathe, animationDuration: "1.6s", animationIterationCount: "infinite" },
  site: { marginInlineStart: space.xs },
});
