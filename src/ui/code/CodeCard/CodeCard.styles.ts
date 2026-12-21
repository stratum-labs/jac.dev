import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { shadow } from "@/ui/tokens/shadow.stylex";

/** What `CodeCard` draws with. */
export const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    minWidth: 0,
    // Fills its slot, so stacked cards of different lengths cover one another.
    height: "100%",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: color.line,
    borderRadius: radius.lg,
    backgroundColor: color.canvas,
    boxShadow: shadow.card,
  },
  body: { flexGrow: 1, minHeight: 0, overflowY: "auto", scrollbarWidth: "thin" },
});
