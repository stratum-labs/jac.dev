import * as stylex from "@stylexjs/stylex";

import { duration, easing } from "@/ui/tokens/motion.stylex";

const appear = stylex.keyframes({ from: { opacity: 0, transform: "translateY(4px)" }, to: { opacity: 1, transform: "none" } });

/** A tag sits a hair above its jack, and fades in by itself once the drop has settled, so the fade never holds the tag's placement. */
export const styles = stylex.create({
  tag: { paddingBottom: 4 },
  enter: {
    display: "block",
    animationName: appear,
    animationDuration: duration.slow,
    animationDelay: "2.6s",
    animationFillMode: "both",
    animationTimingFunction: easing.enter,
  },
});
