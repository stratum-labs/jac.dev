import * as stylex from "@stylexjs/stylex";

import { duration, easing } from "@/ui/tokens/motion.stylex";

/**
 * The flat mark fades out as the 3D jack fades in over it; the jack's canvas
 * overhangs the mark's box on every side by the room it turns in.
 */
export const styles = stylex.create({
  mark: { display: "block" },
  fade: { transitionProperty: "opacity", transitionDuration: duration.base, transitionTimingFunction: easing.standard },
  gone: { opacity: 0 },
  stage: {
    position: "absolute",
    // Wider than its box, by design: the reset caps canvases at their box.
    maxWidth: "none",
    pointerEvents: "none",
    opacity: 0,
    transitionProperty: "opacity",
    transitionDuration: duration.base,
    transitionTimingFunction: easing.standard,
  },
  stageSize: (side: number, overhang: number) => ({ width: side, height: side, top: -overhang, left: -overhang }),
  here: { opacity: 1 },
});
