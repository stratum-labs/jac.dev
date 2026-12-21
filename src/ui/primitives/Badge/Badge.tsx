import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/primitives/Badge/Badge.styles";
import { Box, type BoxStyle } from "@/ui/primitives/Box/Box";

type BadgeProps = {
  children: ReactNode;
  /** Its fill: a background and the ink that reads on it. */
  tone?: BoxStyle["fill"];
  xstyle?: stylex.StyleXStyles;
};

/** Small status label. */
export function Badge({ children, tone = "accentSoft", xstyle }: BadgeProps) {
  return (
    <Box as="span" height={22} paddingInline="xs" radius="sm" fill={tone} xstyle={[styles.badge, xstyle]}>
      {children}
    </Box>
  );
}
