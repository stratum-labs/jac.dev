import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** What `CodeCardHeader` draws with. */
export const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "stretch",
    minHeight: { default: 40, [media.sm]: 48 },
    flexShrink: 0,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.line,
  },
  title: {
    display: "flex",
    alignItems: "center",
    flexGrow: 1,
    minWidth: 0,
    paddingInline: space.md,
  },
  actions: { display: "flex", alignItems: "center", gap: space.xxs, paddingInlineEnd: space.xs },
});
