import * as stylex from "@stylexjs/stylex";

import { space } from "@/ui/tokens/space.stylex";

/** The result is set in past the line's chevron, so it starts under the tool's name. */
export const styles = stylex.create({
  result: {
    paddingTop: space.xxs,
    paddingBottom: space.sm,
    paddingInlineStart: 30,
    paddingInlineEnd: space.sm,
  },
});
