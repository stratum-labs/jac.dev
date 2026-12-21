import * as stylex from "@stylexjs/stylex";

/** What `SequenceCard` draws with. */
export const styles = stylex.create({
  card: { position: "relative", maxWidth: "min(100%, 40ch)" },
  line: { overflowWrap: "break-word" },
});
