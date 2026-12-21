import * as stylex from "@stylexjs/stylex";

const base = stylex.create({
  name: { gridRow: "1", whiteSpace: "nowrap" },
});

const sideStyles = stylex.create({
  start: { justifySelf: "start" },
  center: { justifySelf: "center" },
  end: { justifySelf: "end" },
});

/** What `SequenceLanes` draws with: `base`, always, and `side`, which way it faces, as `laneSpan` reads it from the lanes. */
export const styles = { base, side: sideStyles };
