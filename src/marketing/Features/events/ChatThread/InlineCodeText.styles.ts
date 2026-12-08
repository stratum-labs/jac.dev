import * as stylex from "@stylexjs/stylex";

/** A code chip hugs its text: tighter than the smallest space token, as inline code in a chat app is. */
export const styles = stylex.create({
  chip: { paddingInline: 4, paddingBlock: 1, lineHeight: "inherit" },
});
