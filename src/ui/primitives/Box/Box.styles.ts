import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { radius as radii } from "@/ui/tokens/radius.stylex";
import { shadow as shadows } from "@/ui/tokens/shadow.stylex";
import { space } from "@/ui/tokens/space.stylex";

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

/** What `Box` draws with: a map per style prop, named for it and typing it (`padding` to `pointer`); `flex` for its `grow` and `fixed`; and `size`, the lengths set per box. */
export const styles = { padding, paddingInline, paddingBlock, paddingStart, paddingEnd, paddingTop, paddingBottom, marginTop, marginBottom, push, radius, fill, border, ruled, position, overflow, shadow, pointer, flex, size };
