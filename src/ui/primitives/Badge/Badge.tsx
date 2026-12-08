import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { Box, type BoxStyle } from "@/ui/primitives/Box/Box";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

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

const styles = stylex.create({
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xxs,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    whiteSpace: "nowrap",
  },
});
