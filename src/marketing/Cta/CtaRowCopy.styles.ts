import * as stylex from "@stylexjs/stylex";

/** Two pixels between title and detail: tighter than the smallest space token, as a two-line label is set. A long install command breaks anywhere. */
export const styles = stylex.create({
  lines: { gap: 2 },
  title: { overflowWrap: "anywhere" },
});
