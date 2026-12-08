import * as stylex from "@stylexjs/stylex";

/**
 * Compile-time container queries: widths of the nearest element with
 * `containerType` set, not of the viewport. Use as a condition key:
 * `{ default: x, [container.md]: y }`.
 */
export const container = stylex.defineConsts({
  md: "@container (min-width: 520px)",
});
