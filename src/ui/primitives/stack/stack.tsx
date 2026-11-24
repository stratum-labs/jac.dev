import type { ComponentProps } from "react";
import * as stylex from "@stylexjs/stylex";

import type { PrimitiveProps } from "@/ui/primitives/primitive-props";
import { space } from "@/ui/tokens/space.stylex";

type StackElement =
  | "div"
  | "section"
  | "article"
  | "header"
  | "footer"
  | "nav"
  | "main"
  | "ul"
  | "ol"
  | "li";

type StackProps<E extends StackElement> = PrimitiveProps<
  E,
  {
    direction?: keyof typeof directionStyles;
    gap?: keyof typeof gapStyles;
    align?: keyof typeof alignStyles;
    justify?: keyof typeof justifyStyles;
    wrap?: boolean;
  }
>;

/** Flex layout. Variant props cover the common cases; `xstyle` covers the rest. */
export function Stack<E extends StackElement = "div">({
  as,
  direction = "column",
  gap = "md",
  align,
  justify,
  wrap = false,
  xstyle,
  ...props
}: StackProps<E>) {
  // Public props are typed for `E`. JSX cannot check a union tag, so the body treats it as a div.
  const Element = (as ?? "div") as "div";
  return (
    <Element
      {...(props as ComponentProps<"div">)}
      {...stylex.props(
        styles.root,
        directionStyles[direction],
        gapStyles[gap],
        align && alignStyles[align],
        justify && justifyStyles[justify],
        wrap && styles.wrap,
        xstyle,
      )}
    />
  );
}

const styles = stylex.create({
  root: { display: "flex", minWidth: 0 },
  wrap: { flexWrap: "wrap" },
});

const directionStyles = stylex.create({
  row: { flexDirection: "row" },
  column: { flexDirection: "column" },
});

const gapStyles = stylex.create({
  none: { gap: space.none },
  xxs: { gap: space.xxs },
  xs: { gap: space.xs },
  sm: { gap: space.sm },
  md: { gap: space.md },
  lg: { gap: space.lg },
  xl: { gap: space.xl },
  xxl: { gap: space.xxl },
  xxxl: { gap: space.xxxl },
});

const alignStyles = stylex.create({
  start: { alignItems: "flex-start" },
  center: { alignItems: "center" },
  end: { alignItems: "flex-end" },
  stretch: { alignItems: "stretch" },
  baseline: { alignItems: "baseline" },
});

const justifyStyles = stylex.create({
  start: { justifyContent: "flex-start" },
  center: { justifyContent: "center" },
  end: { justifyContent: "flex-end" },
  between: { justifyContent: "space-between" },
});
