import * as stylex from "@stylexjs/stylex";

/** 4px base. `section` is fluid so vertical rhythm scales with the viewport. */
export const space = stylex.defineVars({
  none: "0",
  xxs: "4px",
  xs: "8px",
  sm: "12px",
  md: "16px",
  lg: "24px",
  xl: "32px",
  xxl: "48px",
  xxxl: "64px",
  section: "clamp(64px, 6rem + 4vw, 160px)",
});
