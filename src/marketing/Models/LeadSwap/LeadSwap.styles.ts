import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

/**
 * Code in running text: the mono face a size under the lead's words round it,
 * on the accent's wash, breaking at its spaces first and inside a word only
 * when it can't fit, so a long URL stays in the line.
 */
export const styles = stylex.create({
  code: {
    fontFamily: fontFamily.mono,
    fontSize: fontSize.md,
    backgroundColor: color.accentSoft,
    borderRadius: radius.sm,
    paddingInline: space.xxs,
    boxDecorationBreak: "clone",
    overflowWrap: "anywhere",
  },
});
