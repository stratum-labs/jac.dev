import * as stylex from "@stylexjs/stylex";

/** Stacking order for things laid over the page, lowest first. */
export const layer = stylex.defineConsts({
  /** Controls beside a figure whose canvas spills over them, such as a code card: kept above it so they can still be used. */
  overFigure: "1",
  /** Annotations over a picture, such as a selected piece's card or its name tag: above the page's content, below the header. */
  annotation: "5",
  /** The sticky site header: what scrolls under it, annotations included, passes beneath it. */
  header: "10",
  /** A dialog and the backdrop that catches clicks beside it: over everything, the header included. */
  dialog: "20",
});
