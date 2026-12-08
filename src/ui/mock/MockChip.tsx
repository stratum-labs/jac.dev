import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { duration } from "@/ui/tokens/motion.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

type MockChipProps = {
  icon?: ReactNode;
  children: ReactNode;
  tone?: keyof typeof toneStyles;
  xstyle?: stylex.StyleXStyles;
};

/** A pill of app status, like "Paused" or "$5 / 1k requests". */
export function MockChip({ icon, children, tone = "neutral", xstyle }: MockChipProps) {
  return (
    <span {...stylex.props(styles.root, toneStyles[tone], xstyle)}>
      {icon}
      {children}
    </span>
  );
}

const styles = stylex.create({
  root: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xxs,
    height: 24,
    paddingInline: space.xs,
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: radius.pill,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    whiteSpace: "nowrap",
    transitionProperty: "background-color, border-color, color",
    transitionDuration: duration.base,
  },
});

const toneStyles = stylex.create({
  neutral: { borderColor: color.line, backgroundColor: color.canvas, color: color.inkMuted },
  accent: { borderColor: color.accentSoft, backgroundColor: color.accentSoft, color: color.accent },
});
