import type { ComponentProps } from "react";
import * as stylex from "@stylexjs/stylex";

import type { PrimitiveProps } from "@/ui/primitives/primitive-props";
import { color } from "@/ui/tokens/color.stylex";
import { fontFamily, fontSize, fontWeight, lineHeight } from "@/ui/tokens/typography.stylex";

type TextElement = "p" | "span" | "div" | "strong" | "em" | "small" | "code";

type TextProps<E extends TextElement> = PrimitiveProps<
  E,
  {
    size?: keyof typeof sizeStyles;
    tone?: keyof typeof toneStyles;
    weight?: keyof typeof weightStyles;
    mono?: boolean;
  }
>;

/** Body copy. Headings use <Heading>. */
export function Text<E extends TextElement = "p">({
  as,
  size = "md",
  tone = "default",
  weight = "regular",
  mono = false,
  xstyle,
  ...props
}: TextProps<E>) {
  // Public props are typed for `E`. JSX cannot check a union tag, so the body treats it as a p.
  const Element = (as ?? "p") as "p";
  return (
    <Element
      {...(props as ComponentProps<"p">)}
      {...stylex.props(
        styles.root,
        sizeStyles[size],
        toneStyles[tone],
        weightStyles[weight],
        mono && styles.mono,
        xstyle,
      )}
    />
  );
}

const styles = stylex.create({
  root: { fontFamily: fontFamily.sans, lineHeight: lineHeight.normal },
  mono: { fontFamily: fontFamily.mono, fontFeatureSettings: '"liga" 0' },
});

const sizeStyles = stylex.create({
  xs: { fontSize: fontSize.xs },
  sm: { fontSize: fontSize.sm },
  md: { fontSize: fontSize.md },
  lg: { fontSize: fontSize.lg, lineHeight: lineHeight.relaxed },
});

const toneStyles = stylex.create({
  default: { color: color.ink },
  muted: { color: color.inkMuted },
  subtle: { color: color.inkSubtle },
  accent: { color: color.accent },
});

const weightStyles = stylex.create({
  regular: { fontWeight: fontWeight.regular },
  medium: { fontWeight: fontWeight.medium },
  semibold: { fontWeight: fontWeight.semibold },
});
