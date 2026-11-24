import * as stylex from "@stylexjs/stylex";

/** Every wording in one grid cell, so the cell is as tall as the tallest; all but the one shown are unseen. */
export const styles = stylex.create({
  stack: { display: "grid" },
  layer: { gridRow: 1, gridColumn: 1 },
  unseen: { visibility: "hidden" },
});
