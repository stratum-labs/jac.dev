import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { container } from "@/ui/tokens/container.stylex";
import { fontSize } from "@/ui/tokens/typography.stylex";

/** The tree shows once the window has room, ruled off from the code, its entries two pixels apart in small muted type. */
export const styles = stylex.create({
  tree: {
    display: { default: "none", [container.md]: "flex" },
    gap: 2,
    borderInlineEndWidth: 1,
    borderInlineEndStyle: "solid",
    borderInlineEndColor: color.line,
    fontSize: fontSize.xs,
    color: color.inkMuted,
  },
  project: { lineHeight: "inherit" },
});
