import * as stylex from "@stylexjs/stylex";

/** What `MockApp` draws with. */
export const styles = stylex.create({
  root: { position: "relative", containerType: "inline-size", display: "flex", minWidth: 0 },
  page: { position: "relative", display: "flex", flexDirection: "column", flexGrow: 1, minWidth: 0 },
});
