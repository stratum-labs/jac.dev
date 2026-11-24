import * as stylex from "@stylexjs/stylex";

/**
 * CSS transitions only (hover, focus, color). JS-driven animation reads
 * src/ui/motion/transitions.ts, because Motion cannot read CSS variables.
 */
export const duration = stylex.defineVars({
  instant: "80ms",
  fast: "160ms",
  base: "240ms",
  slow: "400ms",
});

/** Curves for CSS transitions, mirrored in `ui/motion/transition.ts`. */
export const easing = stylex.defineVars({
  standard: "cubic-bezier(0.2, 0, 0, 1)",
  enter: "cubic-bezier(0.16, 1, 0.3, 1)",
  exit: "cubic-bezier(0.7, 0, 0.84, 0)",
});
