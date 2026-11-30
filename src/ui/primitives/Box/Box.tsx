import type { ComponentProps } from "react";
import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { radius as radii } from "@/ui/tokens/radius.stylex";
import { shadow as shadows } from "@/ui/tokens/shadow.stylex";
import { space } from "@/ui/tokens/space.stylex";

import type { PrimitiveProps } from "@/ui/primitives/PrimitiveProps";

/** Elements a box may render as. */
export type BoxElement = "div" | "span" | "p" | "button" | "h1" | "h2" | "h3" | "h4" | "section" | "article" | "header" | "footer" | "nav" | "main" | "aside" | "ul" | "ol" | "li" | "dl" | "dt" | "dd" | "figure" | "blockquote" | "code" | "pre" | "kbd" | "mark" | "strong" | "em" | "small" | "time" | "label" | "table" | "thead" | "tbody" | "tr" | "th" | "td";

/** A length in pixels, a measure in characters (`"44ch"`), or `full` for the whole of its container. */
type Length = number | "full" | `${number}ch`;

/** How a box is spaced, filled, edged, sized and placed: every variant draws on the tokens. */
export type BoxStyle = {
  padding?: keyof typeof padding;
  paddingInline?: keyof typeof paddingInline;
  paddingBlock?: keyof typeof paddingBlock;
  paddingStart?: keyof typeof paddingStart;
  paddingEnd?: keyof typeof paddingEnd;
  paddingTop?: keyof typeof paddingTop;
  paddingBottom?: keyof typeof paddingBottom;
  marginTop?: keyof typeof marginTop;
  marginBottom?: keyof typeof marginBottom;
  /** Pushes the box to the far end of its row (`end`), or everything after it there (`start`). */
  push?: keyof typeof push;
  radius?: keyof typeof radius;
  fill?: keyof typeof fill;
  border?: keyof typeof border;
  ruled?: keyof typeof ruled;
  /** `fill` lays it over the whole of its positioned parent. */
  position?: keyof typeof position;
  overflow?: keyof typeof overflow;
  shadow?: keyof typeof shadow;
  /** Whether it takes the pointer: `auto` for copy laid over a figure that otherwise lets the pointer through. */
  pointer?: keyof typeof pointer;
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
    style.padding && padding[style.padding],
    style.paddingInline && paddingInline[style.paddingInline],
    style.paddingBlock && paddingBlock[style.paddingBlock],
    style.paddingStart && paddingStart[style.paddingStart],
    style.paddingEnd && paddingEnd[style.paddingEnd],
    style.paddingTop && paddingTop[style.paddingTop],
    style.paddingBottom && paddingBottom[style.paddingBottom],
    style.marginTop && marginTop[style.marginTop],
    style.marginBottom && marginBottom[style.marginBottom],
    style.push && push[style.push],
    style.radius && radius[style.radius],
    style.fill && fill[style.fill],
    style.border && border[style.border],
    style.ruled && ruled[style.ruled],
    style.position && position[style.position],
    style.overflow && overflow[style.overflow],
    style.shadow && shadow[style.shadow],
    style.pointer && pointer[style.pointer],
    style.grow && flex.grow,
    style.fixed && flex.fixed,
    style.width !== undefined && size.width(cssLength(style.width)),
    style.height !== undefined && size.height(cssLength(style.height)),
    style.minHeight !== undefined && size.minHeight(cssLength(style.minHeight)),
    style.maxWidth !== undefined && size.maxWidth(cssLength(style.maxWidth)),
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

const padding = stylex.create({
  none: { padding: space.none },
  xxs: { padding: space.xxs },
  xs: { padding: space.xs },
  sm: { padding: space.sm },
  md: { padding: space.md },
  lg: { padding: space.lg },
  xl: { padding: space.xl },
  xxl: { padding: space.xxl },
  xxxl: { padding: space.xxxl },
});

const paddingInline = stylex.create({
  none: { paddingInline: space.none },
  xxs: { paddingInline: space.xxs },
  xs: { paddingInline: space.xs },
  sm: { paddingInline: space.sm },
  md: { paddingInline: space.md },
  lg: { paddingInline: space.lg },
  xl: { paddingInline: space.xl },
  xxl: { paddingInline: space.xxl },
  xxxl: { paddingInline: space.xxxl },
});

const paddingBlock = stylex.create({
  none: { paddingBlock: space.none },
  xxs: { paddingBlock: space.xxs },
  xs: { paddingBlock: space.xs },
  sm: { paddingBlock: space.sm },
  md: { paddingBlock: space.md },
  lg: { paddingBlock: space.lg },
  xl: { paddingBlock: space.xl },
  xxl: { paddingBlock: space.xxl },
  xxxl: { paddingBlock: space.xxxl },
});

const paddingStart = stylex.create({
  none: { paddingInlineStart: space.none },
  xxs: { paddingInlineStart: space.xxs },
  xs: { paddingInlineStart: space.xs },
  sm: { paddingInlineStart: space.sm },
  md: { paddingInlineStart: space.md },
  lg: { paddingInlineStart: space.lg },
  xl: { paddingInlineStart: space.xl },
  xxl: { paddingInlineStart: space.xxl },
  xxxl: { paddingInlineStart: space.xxxl },
});

const paddingEnd = stylex.create({
  none: { paddingInlineEnd: space.none },
  xxs: { paddingInlineEnd: space.xxs },
  xs: { paddingInlineEnd: space.xs },
  sm: { paddingInlineEnd: space.sm },
  md: { paddingInlineEnd: space.md },
  lg: { paddingInlineEnd: space.lg },
  xl: { paddingInlineEnd: space.xl },
  xxl: { paddingInlineEnd: space.xxl },
  xxxl: { paddingInlineEnd: space.xxxl },
});

const paddingTop = stylex.create({
  none: { paddingTop: space.none },
  xxs: { paddingTop: space.xxs },
  xs: { paddingTop: space.xs },
  sm: { paddingTop: space.sm },
  md: { paddingTop: space.md },
  lg: { paddingTop: space.lg },
  xl: { paddingTop: space.xl },
  xxl: { paddingTop: space.xxl },
  xxxl: { paddingTop: space.xxxl },
});

const paddingBottom = stylex.create({
  none: { paddingBottom: space.none },
  xxs: { paddingBottom: space.xxs },
  xs: { paddingBottom: space.xs },
  sm: { paddingBottom: space.sm },
  md: { paddingBottom: space.md },
  lg: { paddingBottom: space.lg },
  xl: { paddingBottom: space.xl },
  xxl: { paddingBottom: space.xxl },
  xxxl: { paddingBottom: space.xxxl },
});

const marginTop = stylex.create({
  none: { marginTop: space.none },
  xxs: { marginTop: space.xxs },
  xs: { marginTop: space.xs },
  sm: { marginTop: space.sm },
  md: { marginTop: space.md },
  lg: { marginTop: space.lg },
  xl: { marginTop: space.xl },
  xxl: { marginTop: space.xxl },
  xxxl: { marginTop: space.xxxl },
});

const marginBottom = stylex.create({
  none: { marginBottom: space.none },
  xxs: { marginBottom: space.xxs },
  xs: { marginBottom: space.xs },
  sm: { marginBottom: space.sm },
  md: { marginBottom: space.md },
  lg: { marginBottom: space.lg },
  xl: { marginBottom: space.xl },
  xxl: { marginBottom: space.xxl },
  xxxl: { marginBottom: space.xxxl },
});

const push = stylex.create({
  start: { marginInlineEnd: "auto" },
  end: { marginInlineStart: "auto" },
});

const radius = stylex.create({
  none: { borderRadius: radii.none },
  sm: { borderRadius: radii.sm },
  md: { borderRadius: radii.md },
  lg: { borderRadius: radii.lg },
  xl: { borderRadius: radii.xl },
  pill: { borderRadius: radii.pill },
});

/** A background and the ink that reads on it, so text inside needs no tone of its own. Washes tint the background only. */
const fill = stylex.create({
  canvas: { backgroundColor: color.canvas, color: color.ink },
  surface: { backgroundColor: color.surface, color: color.ink },
  raised: { backgroundColor: color.surfaceRaised, color: color.ink },
  accentWash: { backgroundColor: color.accentSoft },
  negativeWash: { backgroundColor: color.negativeSoft },
  cautionWash: { backgroundColor: color.cautionSoft, color: color.ink },
  inverse: { backgroundColor: color.inverse, color: color.inverseInk },
  accent: { backgroundColor: color.accent, color: color.accentInk },
  accentSoft: { backgroundColor: color.accentSoft, color: color.accent },
  neutral: { backgroundColor: color.surfaceRaised, color: color.inkMuted },
});

const border = stylex.create({
  line: { borderWidth: 1, borderStyle: "solid", borderColor: color.line },
  strong: { borderWidth: 1, borderStyle: "solid", borderColor: color.lineStrong },
});

/** A hairline rule along one or both of the box's edges. */
const ruled = stylex.create({
  top: { borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: color.line },
  bottom: { borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: color.line },
  block: { borderBlockWidth: 1, borderBlockStyle: "solid", borderBlockColor: color.line },
});

const position = stylex.create({
  relative: { position: "relative" },
  absolute: { position: "absolute" },
  fill: { position: "absolute", inset: 0 },
});

const overflow = stylex.create({
  hidden: { overflow: "hidden" },
  clip: { overflow: "clip" },
});

const shadow = stylex.create({
  card: { boxShadow: shadows.card },
  float: { boxShadow: shadows.float },
});

const pointer = stylex.create({
  auto: { pointerEvents: "auto" },
  none: { pointerEvents: "none" },
});

const flex = stylex.create({
  grow: { flexGrow: 1, minWidth: 0 },
  fixed: { flexShrink: 0 },
});

/** Sizes a design gives as plain pixels, such as a mock table's columns: set per box. */
const size = stylex.create({
  width: (value: string) => ({ width: value }),
  height: (value: string) => ({ height: value }),
  minHeight: (value: string) => ({ minHeight: value }),
  maxWidth: (value: string) => ({ maxWidth: value }),
});
