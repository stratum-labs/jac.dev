import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The docs links and the rule after them show only once the header has room, and so do log in and sign up when a menu holds them on a phone. */
export const styles = stylex.create({
  wide: { display: { default: "none", [media.sm]: "inline-flex" } },
  rule: {
    display: { default: "none", [media.sm]: "block" },
    width: 1,
    height: 16,
    marginInline: space.xs,
    backgroundColor: color.line,
  },
});
