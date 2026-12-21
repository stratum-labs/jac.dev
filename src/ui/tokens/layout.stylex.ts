import * as stylex from "@stylexjs/stylex";

/** The page's column: the gutter at the screen's edges, and the widest the content may run; and the sticky bar over it, which what drops from it starts below. */
export const layout = stylex.defineVars({
  gutter: "clamp(16px, 4vw, 32px)",
  contentMax: "1200px",
  /** The sticky top bar's height, its rule included: 60px of bar and a 1px line. The bar reads it, and so does what drops below it. */
  bar: "61px",
});
