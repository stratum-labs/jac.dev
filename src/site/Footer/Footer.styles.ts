import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/**
 * The page's ruled grid, kept for the footer alone: a hairline across its
 * top, and on wide screens a rail either side of its column. The brand and
 * the columns sit side by side once there is room.
 */
export const styles = stylex.create({
  band: { borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: color.line },
  rails: {
    borderInlineWidth: { default: 0, [media.lg]: 1 },
    borderInlineStyle: "solid",
    borderInlineColor: color.line,
  },
  top: {
    display: "grid",
    gap: space.xxl,
    gridTemplateColumns: { default: "1fr", [media.md]: "minmax(0, 1fr) auto" },
  },
});
