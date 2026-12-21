import type { ComponentProps } from "react";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/primitives/Box/Box.styles";
import type { PrimitiveProps } from "@/ui/primitives/PrimitiveProps";

/** Elements a box may render as. */
export type BoxElement = "div" | "span" | "p" | "button" | "h1" | "h2" | "h3" | "h4" | "section" | "article" | "header" | "footer" | "nav" | "main" | "aside" | "ul" | "ol" | "li" | "dl" | "dt" | "dd" | "figure" | "blockquote" | "code" | "pre" | "kbd" | "mark" | "strong" | "em" | "small" | "time" | "label" | "table" | "thead" | "tbody" | "tr" | "th" | "td";

/** A length in pixels, a measure in characters (`"44ch"`), or `full` for the whole of its container. */
type Length = number | "full" | `${number}ch`;

/** How a box is spaced, filled, edged, sized and placed: every variant draws on the tokens. */
export type BoxStyle = {
  padding?: keyof typeof styles.padding;
  paddingInline?: keyof typeof styles.paddingInline;
  paddingBlock?: keyof typeof styles.paddingBlock;
  paddingStart?: keyof typeof styles.paddingStart;
  paddingEnd?: keyof typeof styles.paddingEnd;
  paddingTop?: keyof typeof styles.paddingTop;
  paddingBottom?: keyof typeof styles.paddingBottom;
  marginTop?: keyof typeof styles.marginTop;
  marginBottom?: keyof typeof styles.marginBottom;
  /** Pushes the box to the far end of its row (`end`), or everything after it there (`start`). */
  push?: keyof typeof styles.push;
  radius?: keyof typeof styles.radius;
  fill?: keyof typeof styles.fill;
  border?: keyof typeof styles.border;
  ruled?: keyof typeof styles.ruled;
  /** `fill` lays it over the whole of its positioned parent. */
  position?: keyof typeof styles.position;
  overflow?: keyof typeof styles.overflow;
  shadow?: keyof typeof styles.shadow;
  /** Whether it takes the pointer: `auto` for copy laid over a figure that otherwise lets the pointer through. */
  pointer?: keyof typeof styles.pointer;
  /** Takes the room left in its row (and may shrink past its content). */
  grow?: boolean;
  /** Keeps its size in a row that runs short of room. */
  fixed?: boolean;
  width?: Length;
  height?: Length;
  minHeight?: Length;
  maxWidth?: Length;
};

/** A box's styles, in a fixed order, so the caller's `xstyle` after them still wins. */
function boxStyle(style: BoxStyle): stylex.StyleXStyles {
  const cssLength = (length: Length) => (length === "full" ? "100%" : typeof length === "number" ? `${length}px` : length);
  return [
    style.padding && styles.padding[style.padding],
    style.paddingInline && styles.paddingInline[style.paddingInline],
    style.paddingBlock && styles.paddingBlock[style.paddingBlock],
    style.paddingStart && styles.paddingStart[style.paddingStart],
    style.paddingEnd && styles.paddingEnd[style.paddingEnd],
    style.paddingTop && styles.paddingTop[style.paddingTop],
    style.paddingBottom && styles.paddingBottom[style.paddingBottom],
    style.marginTop && styles.marginTop[style.marginTop],
    style.marginBottom && styles.marginBottom[style.marginBottom],
    style.push && styles.push[style.push],
    style.radius && styles.radius[style.radius],
    style.fill && styles.fill[style.fill],
    style.border && styles.border[style.border],
    style.ruled && styles.ruled[style.ruled],
    style.position && styles.position[style.position],
    style.overflow && styles.overflow[style.overflow],
    style.shadow && styles.shadow[style.shadow],
    style.pointer && styles.pointer[style.pointer],
    style.grow && styles.flex.grow,
    style.fixed && styles.flex.fixed,
    style.width !== undefined && styles.size.width(cssLength(style.width)),
    style.height !== undefined && styles.size.height(cssLength(style.height)),
    style.minHeight !== undefined && styles.size.minHeight(cssLength(style.minHeight)),
    style.maxWidth !== undefined && styles.size.maxWidth(cssLength(style.maxWidth)),
  ];
}

/** A box's props: its element, its style variants, and that element's own props. */
export type BoxProps<E extends BoxElement> = PrimitiveProps<E, BoxStyle>;

/** Splits a primitive's props into its box style and everything it passes to the element. */
function splitBoxStyle<P extends BoxStyle>(props: P): { style: BoxStyle; rest: Omit<P, keyof BoxStyle> } {
  const style: Record<string, unknown> = {};
  const rest: Record<string, unknown> = { ...props };
  for (const key of STYLE_KEYS) {
    if (key in rest) style[key] = rest[key];
    delete rest[key];
  }
  return { style: style as BoxStyle, rest: rest as Omit<P, keyof BoxStyle> };
}

/** The base of every primitive: any element, spaced, filled, edged, sized and placed by variant props. */
export function Box<E extends BoxElement = "div">({ as, xstyle, ...props }: BoxProps<E>) {
  const { style, rest } = splitBoxStyle(props);
  // Public props are typed for `E`. JSX cannot check a union tag, so the body treats it as a div.
  const Element = (as ?? "div") as "div";
  return <Element {...(rest as ComponentProps<"div">)} {...stylex.props(boxStyle(style), xstyle)} />;
}

const STYLE_KEYS = ["padding", "paddingInline", "paddingBlock", "paddingStart", "paddingEnd", "paddingTop", "paddingBottom", "marginTop", "marginBottom", "push", "radius", "fill", "border", "ruled", "position", "overflow", "shadow", "pointer", "grow", "fixed", "width", "height", "minHeight", "maxWidth"] as const;
