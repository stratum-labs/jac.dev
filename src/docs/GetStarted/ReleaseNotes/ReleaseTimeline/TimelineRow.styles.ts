import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The date's column, in px: room for "30 September". */
const DATE_WIDTH = 112;

/** Where the date sticks, in px: clear of the sticky header (61px) with a little air, as the docs' side columns do. */
const STICKY_TOP = 72;

/** The dot's width, in px, centred on the 1px line. */
const DOT = 7;

/** The dot's top, in px: level with the middle of an entry title's first line. */
const DOT_TOP = 14;

/**
 * From `md`, a row is the date's column and the content's, the line drawn
 * down the gap between them as the row's background so it runs unbroken from
 * row to row. The date sticks under the header while its row scrolls by,
 * carrying its dot down the line, and lets go at the end of its row's
 * content, a space above the next entry's date. On a phone the date sits
 * over the content, with no line. The content starts at the top of its row
 * rather than stretch: stretched, a table's scrolling frame in it can be
 * squeezed shut.
 */
export const styles = stylex.create({
  row: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1fr)", [media.md]: `${DATE_WIDTH}px minmax(0, 1fr)` },
    columnGap: space.xl,
    rowGap: space.xs,
    paddingBottom: space.xxl,
    backgroundImage: { default: "none", [media.md]: `linear-gradient(${color.line}, ${color.line})` },
    backgroundRepeat: "no-repeat",
    backgroundSize: "1px 100%",
    backgroundPosition: `calc(${DATE_WIDTH}px + ${space.xl} / 2) 0`,
  },
  date: {
    alignSelf: "start",
    position: { default: "static", [media.md]: "sticky" },
    top: STICKY_TOP,
    paddingTop: { default: 0, [media.md]: space.xs },
  },
  content: { minWidth: 0, alignSelf: "start", paddingInlineStart: { default: 0, [media.md]: space.lg } },
  dot: {
    display: { default: "none", [media.md]: "block" },
    position: "absolute",
    top: DOT_TOP,
    insetInlineStart: `calc(100% + ${space.xl} / 2 - ${(DOT - 1) / 2}px)`,
    width: DOT,
    height: DOT,
  },
});
