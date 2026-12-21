import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** What `MockToolbar` draws with. */
export const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "center",
    gap: space.xs,
    height: 44,
    paddingInline: space.sm,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.line,
  },
});
