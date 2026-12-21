import * as stylex from "@stylexjs/stylex";

import { space } from "@/ui/tokens/space.stylex";

const base = stylex.create({
  root: { display: "flex", minWidth: 0 },
  inline: { display: "inline-flex", minWidth: 0 },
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

/** What `Stack` draws with: `base`, always, then a map per prop it takes (`direction`, `gap`, `align`, `justify`), which types that prop. */
export const styles = { base, direction: directionStyles, gap: gapStyles, align: alignStyles, justify: justifyStyles };
