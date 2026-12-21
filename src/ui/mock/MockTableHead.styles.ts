import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

/** What `MockTableHead` draws with. */
export const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "center",
    gap: space.xs,
    height: 28,
    paddingInline: space.sm,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.line,
    color: color.inkSubtle,
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
    whiteSpace: "nowrap",
  },
});
