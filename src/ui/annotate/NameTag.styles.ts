import * as stylex from "@stylexjs/stylex";

import { fontFamily, fontSize, fontWeight, letterSpacing } from "@/ui/tokens/typography.stylex";

/** What `NameTag` draws with. */
export const styles = stylex.create({
  tag: {
    display: "inline-block",
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    letterSpacing: letterSpacing.wide,
    lineHeight: 1,
    textTransform: "uppercase",
    whiteSpace: "nowrap",
  },
});
