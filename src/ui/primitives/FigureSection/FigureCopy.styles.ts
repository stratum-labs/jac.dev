import * as stylex from "@stylexjs/stylex";

import { layout } from "@/ui/tokens/layout.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** What `FigureCopy` draws with. */
export const styles = stylex.create({
  root: {
    position: "relative",
    pointerEvents: "none",
    display: "flex",
    alignItems: "center",
    flexGrow: 1,
    width: "100%",
    maxWidth: `calc(${layout.contentMax} + 2 * ${layout.gutter})`,
    marginInline: "auto",
    paddingInline: layout.gutter,
    paddingBlock: space.section,
  },
  column: { maxWidth: 520, pointerEvents: "none" },
});
