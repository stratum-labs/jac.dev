import * as stylex from "@stylexjs/stylex";

import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The whole row takes the click, its focus ring drawn inside it. */
export const styles = stylex.create({
  link: {
    display: "block",
    paddingBlock: space.xxs,
    paddingInline: space.sm,
    borderRadius: radius.md,
    outlineOffset: -2,
  },
});
