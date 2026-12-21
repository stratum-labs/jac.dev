import type { ComponentProps } from "react";
import * as stylex from "@stylexjs/stylex";

import { Link } from "@/ui/primitives/Link/Link";
import { color } from "@/ui/tokens/color.stylex";
import { duration } from "@/ui/tokens/motion.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

type TextLinkProps = Omit<ComponentProps<typeof Link>, "className" | "style"> & {
  /** `quiet` is muted until hovered; `ink` reads as the text around it; `underlined` is a link inside a sentence. */
  tone?: keyof typeof toneStyles;
  size?: keyof typeof sizeStyles;
  weight?: keyof typeof weightStyles;
  /** `pill` is a padded, rounded hit area on one line, as a top bar's links are. */
  shape?: keyof typeof shapeStyles;
  /** Lays its content in a row `gap` apart, for a link that carries an icon or a mark. */
  gap?: keyof typeof gapStyles;
  xstyle?: stylex.StyleXStyles;
};

/** A link drawn as text, with a focus ring: for nav, footer and inline links. Buttons use `Button`. */
export function TextLink({ tone = "quiet", size, weight, shape, gap, xstyle, ...props }: TextLinkProps) {
  return (
    <Link
      {...props}
      {...stylex.props(styles.root, toneStyles[tone], size && sizeStyles[size], weight && weightStyles[weight], shape && shapeStyles[shape], gap && [styles.row, gapStyles[gap]], xstyle)}
    />
  );
}

const styles = stylex.create({
  root: {
    transitionProperty: "color",
    transitionDuration: duration.fast,
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
    outlineOffset: 4,
  },
  row: { display: "inline-flex", alignItems: "center" },
});

const toneStyles = stylex.create({
  quiet: { color: { default: color.inkMuted, ":hover": color.ink } },
  ink: { color: color.ink },
  underlined: { color: color.ink, textDecorationLine: "underline", textDecorationColor: color.lineStrong, textUnderlineOffset: 3 },
});

const sizeStyles = stylex.create({
  sm: { fontSize: fontSize.sm },
  md: { fontSize: fontSize.md },
});

const weightStyles = stylex.create({
  medium: { fontWeight: fontWeight.medium },
});

const shapeStyles = stylex.create({
  pill: { display: "inline-flex", alignItems: "center", height: 32, paddingInline: space.sm, whiteSpace: "nowrap", borderRadius: radius.pill, outlineOffset: 0 },
});

const gapStyles = stylex.create({
  xs: { gap: space.xs },
  sm: { gap: space.sm },
});
