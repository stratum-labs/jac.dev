import * as stylex from "@stylexjs/stylex";

/** What `TickerTag` draws with. */
export const styles = stylex.create({
  window: { position: "relative", display: "inline-grid", overflow: "hidden" },
  line: { display: "block" },
  asWritten: { textTransform: "none" },
});
