import type { ComponentProps } from "react";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/primitives/Section/Section.styles";

type SectionProps = Omit<ComponentProps<"section">, "className" | "style"> & {
  /** Vertical rhythm. */
  spacing?: keyof typeof styles.spacing;
  /** Style for the inner, centered column. */
  innerStyle?: stylex.StyleXStyles;
  xstyle?: stylex.StyleXStyles;
};

/** A full-width band with a centered column. */
export function Section({
  spacing = "section",
  innerStyle,
  xstyle,
  children,
  ...props
}: SectionProps) {
  return (
    <section {...props} {...stylex.props(styles.base.root, xstyle)}>
      <div {...stylex.props(styles.base.inner, styles.spacing[spacing], innerStyle)}>{children}</div>
    </section>
  );
}
