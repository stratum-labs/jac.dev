import * as stylex from "@stylexjs/stylex";

/** What `VisuallyHidden` draws with. */
export const styles = stylex.create({
  hidden: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
});
