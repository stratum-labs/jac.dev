import * as stylex from "@stylexjs/stylex";

/** A log line never wraps; its kind's badge is upper case, a pixel taller than its text. */
export const styles = stylex.create({
  line: { whiteSpace: "nowrap" },
  level: { paddingBlock: 1, textTransform: "uppercase" },
});
