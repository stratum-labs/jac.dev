import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { fontFamily, fontSize, fontWeight, letterSpacing } from "@/ui/tokens/typography.stylex";

/** What `Kbd` draws with. */
export const styles = stylex.create({
  key: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: 20,
    color: color.inkMuted,
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    letterSpacing: letterSpacing.wide,
    lineHeight: 1,
    whiteSpace: "nowrap",
  },
});
