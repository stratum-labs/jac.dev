import * as stylex from "@stylexjs/stylex";

/** An entry is two pixels taller than its text, and never wraps. */
export const styles = stylex.create({
  entry: { paddingBlock: 2, whiteSpace: "nowrap" },
});
