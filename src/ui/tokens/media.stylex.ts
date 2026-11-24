import * as stylex from "@stylexjs/stylex";

/**
 * Compile-time constants: inlined into every rule, never emitted as variables.
 * Mobile first. Use as a condition key: `{ default: x, [media.md]: y }`.
 */
export const media = stylex.defineConsts({
  sm: "@media (min-width: 640px)",
  md: "@media (min-width: 900px)",
  lg: "@media (min-width: 1200px)",
  dark: "@media (prefers-color-scheme: dark)",
  reducedMotion: "@media (prefers-reduced-motion: reduce)",
  hover: "@media (hover: hover) and (pointer: fine)",
});
