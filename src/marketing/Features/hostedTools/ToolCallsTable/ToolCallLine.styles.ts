import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { container } from "@/ui/tokens/container.stylex";
import { duration } from "@/ui/tokens/motion.stylex";
import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

/**
 * A call's line: small mono type on one line; its chevron turns a quarter
 * when the call opens. Who called it and how long it took show once the
 * table has room for them.
 */
export const styles = stylex.create({
  line: { fontFamily: fontFamily.mono, fontSize: fontSize.xs, whiteSpace: "nowrap" },
  chevron: {
    flexShrink: 0,
    color: color.inkSubtle,
    transitionProperty: "transform",
    transitionDuration: duration.fast,
  },
  chevronOpen: { transform: "rotate(90deg)" },
  agent: { display: { default: "none", [container.md]: "inline-flex" } },
  took: { display: { default: "none", [container.md]: "block" } },
});
