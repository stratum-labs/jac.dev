import type { ComponentProps } from "react";
import * as stylex from "@stylexjs/stylex";

import type { PrimitiveProps } from "@/ui/primitives/primitive-props";
import { color } from "@/ui/tokens/color.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

type SurfaceElement = "div" | "article" | "section" | "li" | "aside";

type SurfaceProps<E extends SurfaceElement> = PrimitiveProps<
  E,
  {
    tone?: keyof typeof toneStyles;
    padding?: keyof typeof paddingStyles;
    bordered?: boolean;
  }
>;

/** Rounded panel. The warm card from the pricing and download layouts. */
export function Surface<E extends SurfaceElement = "div">({
  as,
  tone = "surface",
  padding = "lg",
  bordered = true,
  xstyle,
  ...props
}: SurfaceProps<E>) {
  // Public props are typed for `E`. JSX cannot check a union tag, so the body treats it as a div.
  const Element = (as ?? "div") as "div";
  return (
    <Element
      {...(props as ComponentProps<"div">)}
      {...stylex.props(
        styles.root,
        toneStyles[tone],
        paddingStyles[padding],
        bordered && styles.bordered,
        xstyle,
      )}
    />
  );
}

const styles = stylex.create({
  root: { borderRadius: radius.xl, minWidth: 0 },
  bordered: { borderWidth: 1, borderStyle: "solid", borderColor: color.line },
});

const toneStyles = stylex.create({
  surface: { backgroundColor: color.surface },
  raised: { backgroundColor: color.surfaceRaised },
  canvas: { backgroundColor: color.canvas },
});

const paddingStyles = stylex.create({
  none: { padding: space.none },
  md: { padding: space.md },
  lg: { padding: space.lg },
  xl: { padding: { default: space.lg, [media.md]: space.xxl } },
});
