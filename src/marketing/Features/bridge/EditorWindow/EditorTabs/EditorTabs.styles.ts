import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { fontSize } from "@/ui/tokens/typography.stylex";

/** The open tab runs the bar's height, ruled at its end, and sits over the bar's bottom rule, as an open tab does. */
export const styles = stylex.create({
  openTab: {
    alignSelf: "stretch",
    borderInlineEndWidth: 1,
    borderInlineEndStyle: "solid",
    borderInlineEndColor: color.line,
    fontSize: fontSize.xs,
    marginBottom: -1,
  },
});
