import * as stylex from "@stylexjs/stylex";

import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/**
 * The desk and its copy in one grid cell on wide screens, the copy over the
 * desk's lower left; on a phone the copy above a taller desk. The frame's
 * shape is set here, before the desk draws, so nothing moves when it does.
 */
export const styles = stylex.create({
  desk: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    rowGap: { default: space.xl, [media.md]: 0 },
  },
  frame: {
    gridRow: { default: "2", [media.md]: "1" },
    gridColumn: "1",
    width: "100%",
    aspectRatio: { default: "0.8", [media.md]: "1.75" },
    // Held to its shape even while a desk laid out for another shape is still drawn in it, so it measures true.
    minHeight: 0,
  },
  copy: {
    gridRow: "1",
    gridColumn: "1",
    alignSelf: { default: "start", [media.md]: "end" },
    maxWidth: { default: null, [media.md]: "46%" },
    position: "relative",
    paddingBlock: { default: 0, [media.md]: space.xl },
    paddingInlineEnd: { default: 0, [media.md]: space.xl },
  },
});
