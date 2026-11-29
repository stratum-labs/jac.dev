import * as stylex from "@stylexjs/stylex";

import { layout } from "@/ui/tokens/layout.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** Where the side columns stick, in px: clear of the sticky header (61px) with a little air. */
const STICKY_TOP = 72;

/**
 * The article alone on a phone; the page list beside it from `md`; the
 * headings on the right from `lg`. The side columns stick under the header
 * and scroll on their own when they run longer than the screen. A page with
 * no headings column (the overview) runs across both.
 */
export const styles = stylex.create({
  shell: {
    display: "grid",
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      [media.md]: "232px minmax(0, 1fr)",
      [media.lg]: "232px minmax(0, 1fr) 200px",
    },
    columnGap: { default: space.none, [media.md]: space.xxl },
    maxWidth: `calc(${layout.contentMax} + 2 * ${layout.gutter})`,
    marginInline: "auto",
    paddingInline: layout.gutter,
  },
  side: {
    position: "sticky",
    top: STICKY_TOP,
    alignSelf: "start",
    maxHeight: `calc(100vh - ${STICKY_TOP}px)`,
    overflowY: "auto",
    paddingBlock: space.xl,
    scrollbarWidth: "thin",
  },
  sidebar: { display: { default: "none", [media.md]: "block" } },
  toc: { display: { default: "none", [media.lg]: "block" } },
  main: { minWidth: 0, paddingBlock: { default: space.xl, [media.md]: space.xxl } },
  wide: { gridColumn: { default: "auto", [media.lg]: "span 2" } },
});
