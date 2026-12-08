import * as stylex from "@stylexjs/stylex";

/** A diagram's grid by its lane count: a column between each pair of lifelines, so grid line `n` is lane `n - 1`. */
export const laneColumns = stylex.create({
  2: { display: "grid", gridTemplateColumns: "minmax(0, 1fr)" },
  3: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))" },
  4: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))" },
});
