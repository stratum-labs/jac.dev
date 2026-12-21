import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize, lineHeight } from "@/ui/tokens/typography.stylex";

/** What `CodeBlock` draws with. */
export const styles = stylex.create({
  pre: {
    overflowX: "auto",
    paddingBlock: { default: space.md, [media.sm]: space.lg },
    paddingInline: { default: space.md, [media.sm]: space.lg },
    color: color.ink,
    fontFamily: fontFamily.mono,
    fontSize: fontSize.code,
    lineHeight: lineHeight.normal,
    tabSize: 2,
    scrollbarWidth: "thin",
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
    outlineOffset: -2,
  },
  code: { display: "block", minWidth: "max-content" },
  line: { display: "block", minHeight: "1lh" },
});
