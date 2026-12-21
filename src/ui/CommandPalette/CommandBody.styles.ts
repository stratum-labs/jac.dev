import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { media } from "@/ui/tokens/media.stylex";

/** What `CommandBody` draws with. */
export const styles = stylex.create({
  body: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1fr)", [media.md]: "minmax(0, 1fr) minmax(0, 1fr)" },
    // Grown from nothing, so the list's length never squeezes the input and footer above and below it.
    flexGrow: 1,
    flexBasis: 0,
    minHeight: 0,
  },
  preview: {
    display: { default: "none", [media.md]: "block" },
    minHeight: 0,
    overflowY: "auto",
    overscrollBehavior: "contain",
    borderInlineStartWidth: 1,
    borderInlineStartStyle: "solid",
    borderInlineStartColor: color.line,
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
    outlineOffset: -2,
  },
});
