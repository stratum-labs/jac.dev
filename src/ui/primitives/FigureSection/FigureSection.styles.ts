import * as stylex from "@stylexjs/stylex";

import { media } from "@/ui/tokens/media.stylex";

/** What `FigureSection` draws with. */
export const styles = stylex.create({
  root: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    minHeight: { default: null, [media.md]: "calc(100svh - 60px)" },
  },
});
