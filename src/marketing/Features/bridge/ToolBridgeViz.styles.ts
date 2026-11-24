import * as stylex from "@stylexjs/stylex";

/**
 * The cloud first, behind, top left; the app in front, lower right, so the
 * line the call edits sits clear of the console, in view above the fold.
 */
export const styles = stylex.create({
  root: { minWidth: 0 },
  console: { width: "84%" },
  editor: { position: "absolute", top: 172, insetInlineEnd: 0, width: "82%" },
});
