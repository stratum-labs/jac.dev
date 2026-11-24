import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { fillStyles } from "@/ui/styles/fill-styles";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize, fontWeight, letterSpacing } from "@/ui/tokens/typography.stylex";

type NameTagProps = {
  children: ReactNode;
  tone?: keyof typeof fillStyles;
  xstyle?: stylex.StyleXStyles;
};

/** A small mono, upper-case tag naming who or what something is, as a multiplayer cursor carries. */
export function NameTag({ children, tone = "inverse", xstyle }: NameTagProps) {
  return <span {...stylex.props(styles.root, fillStyles[tone], xstyle)}>{children}</span>;
}

const styles = stylex.create({
  root: {
    display: "inline-block",
    paddingBlock: space.xxs,
    paddingInline: space.xs,
    borderRadius: radius.sm,
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    letterSpacing: letterSpacing.wide,
    lineHeight: 1,
    textTransform: "uppercase",
    whiteSpace: "nowrap",
  },
});
