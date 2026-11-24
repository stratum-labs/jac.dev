import * as stylex from "@stylexjs/stylex";

/**
 * Cuts text to one line with an ellipsis. A style rather than a component, so
 * it adds to whatever already draws the text (a `Text`, a cell in a mock row)
 * and keeps the font that element sets or inherits.
 */
export const truncateStyles = stylex.create({
  line: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
});
