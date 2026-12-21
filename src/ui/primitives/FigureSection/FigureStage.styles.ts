import * as stylex from "@stylexjs/stylex";

import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** What `FigureStage` draws with. */
export const styles = stylex.create({
  root: {
    position: { default: "relative", [media.md]: "absolute" },
    order: { default: 2, [media.md]: 0 },
    inset: { default: null, [media.md]: 0 },
    pointerEvents: "none",
    paddingBottom: { default: space.xxl, [media.md]: 0 },
  },
  frame: {
    position: { default: "relative", [media.md]: "absolute" },
    top: { default: null, [media.md]: "50%" },
    right: { default: null, [media.md]: 0 },
    width: { default: "100%", [media.md]: "min(60vw, 900px)" },
    maxWidth: { default: 520, [media.md]: "none" },
    marginInline: { default: "auto", [media.md]: 0 },
    transform: { default: null, [media.md]: "translateY(-50%)" },
    // The stage lets clicks through; the figure itself takes drags.
    pointerEvents: "auto",
  },
});
