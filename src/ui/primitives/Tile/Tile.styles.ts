import * as stylex from "@stylexjs/stylex";

/** What `Tile` draws with. */
export const styles = stylex.create({
  block: { display: "grid", placeItems: "center" },
  inline: { display: "inline-grid", placeItems: "center", verticalAlign: "middle" },
});
