import type { ComponentProps } from "react";
import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import {
  fontFamily,
  fontSize,
  fontWeight,
  letterSpacing,
  lineHeight,
} from "@/ui/tokens/typography.stylex";

type HeadingProps = Omit<ComponentProps<"h2">, "className" | "style"> & {
  /** Document outline. Independent of how big it looks. */
  level: 1 | 2 | 3 | 4;
  /** Visual size. Defaults to the size that matches `level`. */
  size?: keyof typeof sizeStyles;
  xstyle?: stylex.StyleXStyles;
};

const defaultSize = { 1: "xl", 2: "lg", 3: "md", 4: "sm" } as const;

/** Section and page titles. `level` sets semantics, `size` sets appearance. */
export function Heading({ level, size = defaultSize[level], xstyle, ...props }: HeadingProps) {
  const Element = `h${level}` as const;
  return <Element {...props} {...stylex.props(styles.root, sizeStyles[size], xstyle)} />;
}

const styles = stylex.create({
  root: {
    color: color.ink,
    fontFamily: fontFamily.sans,
    fontWeight: fontWeight.medium,
  },
});

const sizeStyles = stylex.create({
  display: {
    fontSize: fontSize.display,
    lineHeight: lineHeight.tight,
    letterSpacing: letterSpacing.tight,
  },
  xl: { fontSize: fontSize.xxl, lineHeight: lineHeight.tight, letterSpacing: letterSpacing.tight },
  lg: { fontSize: fontSize.xl, lineHeight: lineHeight.snug, letterSpacing: letterSpacing.snug },
  md: { fontSize: fontSize.lg, lineHeight: lineHeight.snug, letterSpacing: letterSpacing.snug },
  sm: { fontSize: fontSize.md, lineHeight: lineHeight.snug },
});
