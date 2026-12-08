import * as stylex from "@stylexjs/stylex";

import { container } from "@/ui/tokens/container.stylex";

/** The drawer runs the page's height at its end, over the table and the pointer's targets, wider on a narrow page. */
export const styles = stylex.create({
  drawer: {
    position: "absolute",
    top: 0,
    bottom: 0,
    insetInlineEnd: 0,
    width: { default: "78%", [container.md]: "62%" },
    zIndex: 2,
  },
});
