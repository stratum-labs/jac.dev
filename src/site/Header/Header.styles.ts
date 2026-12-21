import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { layer } from "@/ui/tokens/layer.stylex";
import { layout } from "@/ui/tokens/layout.stylex";

/** The bar sticks to the top, frosted over what scrolls beneath, as tall as `layout.bar`, so what drops from it starts right below; and it holds the page's column. */
export const styles = stylex.create({
  bar: {
    position: "sticky",
    top: 0,
    zIndex: layer.header,
    height: layout.bar,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.line,
    backgroundColor: `color-mix(in oklch, ${color.canvas} 78%, transparent)`,
    backdropFilter: "blur(14px) saturate(140%)",
  },
  column: {
    maxWidth: `calc(${layout.contentMax} + 2 * ${layout.gutter})`,
    marginInline: "auto",
    paddingInline: layout.gutter,
  },
});
