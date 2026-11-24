import type { ComponentProps } from "react";
import * as stylex from "@stylexjs/stylex";

import { layout } from "@/ui/tokens/layout.stylex";
import { space } from "@/ui/tokens/space.stylex";

type SectionProps = Omit<ComponentProps<"section">, "className" | "style"> & {
  /** Vertical rhythm. */
  spacing?: keyof typeof spacingStyles;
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
    <section {...props} {...stylex.props(styles.root, xstyle)}>
      <div {...stylex.props(styles.inner, spacingStyles[spacing], innerStyle)}>{children}</div>
    </section>
  );
}

const styles = stylex.create({
  root: { position: "relative" },
  inner: {
    position: "relative",
    width: "100%",
    maxWidth: `calc(${layout.contentMax} + 2 * ${layout.gutter})`,
    marginInline: "auto",
    paddingInline: layout.gutter,
  },
});

const spacingStyles = stylex.create({
  none: { paddingBlock: space.none },
  compact: { paddingBlock: space.xxl },
  section: { paddingBlock: space.section },
});
