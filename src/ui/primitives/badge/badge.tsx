import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { fillStyles } from "@/ui/styles/fill-styles";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

type BadgeProps = {
  children: ReactNode;
  tone?: keyof typeof fillStyles;
  xstyle?: stylex.StyleXStyles;
};

/** Small status label. */
export function Badge({ children, tone = "accentSoft", xstyle }: BadgeProps) {
  return <span {...stylex.props(styles.root, fillStyles[tone], xstyle)}>{children}</span>;
}

const styles = stylex.create({
  root: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xxs,
    height: 22,
    paddingInline: space.xs,
    borderRadius: radius.sm,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    whiteSpace: "nowrap",
  },
});
