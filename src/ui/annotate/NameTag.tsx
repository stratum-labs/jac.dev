import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { Box, type BoxStyle } from "@/ui/primitives/Box/Box";
import { fontFamily, fontSize, fontWeight, letterSpacing } from "@/ui/tokens/typography.stylex";

type NameTagProps = {
  children: ReactNode;
  /** Its fill: a background and the ink that reads on it. */
  tone?: BoxStyle["fill"];
  xstyle?: stylex.StyleXStyles;
};

/** A small mono, upper-case tag naming who or what something is, as a multiplayer cursor carries. */
export function NameTag({ children, tone = "inverse", xstyle }: NameTagProps) {
  return (
    <Box as="span" paddingBlock="xxs" paddingInline="xs" radius="sm" fill={tone} xstyle={[styles.tag, xstyle]}>
      {children}
    </Box>
  );
}

const styles = stylex.create({
  tag: {
    display: "inline-block",
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    letterSpacing: letterSpacing.wide,
    lineHeight: 1,
    textTransform: "uppercase",
    whiteSpace: "nowrap",
  },
});
