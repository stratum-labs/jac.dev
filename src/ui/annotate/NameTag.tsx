import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/annotate/NameTag.styles";
import { Box, type BoxStyle } from "@/ui/primitives/Box/Box";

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
