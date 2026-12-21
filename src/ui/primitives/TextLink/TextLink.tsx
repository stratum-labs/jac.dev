import type { ComponentProps } from "react";
import * as stylex from "@stylexjs/stylex";

import { Link } from "@/ui/primitives/Link/Link";
import { styles } from "@/ui/primitives/TextLink/TextLink.styles";

type TextLinkProps = Omit<ComponentProps<typeof Link>, "className" | "style"> & {
  /** `quiet` is muted until hovered; `ink` reads as the text around it; `underlined` is a link inside a sentence. */
  tone?: keyof typeof styles.tone;
  size?: keyof typeof styles.size;
  weight?: keyof typeof styles.weight;
  /** `pill` is a padded, rounded hit area on one line, as a top bar's links are. */
  shape?: keyof typeof styles.shape;
  /** Lays its content in a row `gap` apart, for a link that carries an icon or a mark. */
  gap?: keyof typeof styles.gap;
  xstyle?: stylex.StyleXStyles;
};

/** A link drawn as text, with a focus ring: for nav, footer and inline links. Buttons use `Button`. */
export function TextLink({ tone = "quiet", size, weight, shape, gap, xstyle, ...props }: TextLinkProps) {
  return (
    <Link
      {...props}
      {...stylex.props(styles.base.root, styles.tone[tone], size && styles.size[size], weight && styles.weight[weight], shape && styles.shape[shape], gap && [styles.base.row, styles.gap[gap]], xstyle)}
    />
  );
}
