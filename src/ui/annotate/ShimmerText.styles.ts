import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";

/**
 * A band of light sweeping across text that is at work, as an AI tool's
 * "Thinking…" label shimmers. The one place a gradient moves rather than a
 * transform: a shimmer has to travel across the letters themselves, which
 * only a text-clipped background can do. It is small, and the reduced-motion
 * reset stops it.
 */
const sweep = stylex.keyframes({
  from: { backgroundPosition: "100% 0" },
  to: { backgroundPosition: "-100% 0" },
});

const base = stylex.create({
  root: {
    backgroundSize: "200% 100%",
    backgroundClip: "text",
    color: "transparent",
    animationName: sweep,
    animationDuration: "1.8s",
    animationTimingFunction: "linear",
    animationIterationCount: "infinite",
  },
});

/** Muted most of the way, full at the band. */
const inkStyles = stylex.create({
  inverse: {
    backgroundImage: `linear-gradient(90deg, color-mix(in oklch, ${color.inverseInk} 55%, transparent) 40%, ${color.inverseInk} 50%, color-mix(in oklch, ${color.inverseInk} 55%, transparent) 60%)`,
  },
  accent: {
    backgroundImage: `linear-gradient(90deg, color-mix(in oklch, ${color.accentInk} 55%, transparent) 40%, ${color.accentInk} 50%, color-mix(in oklch, ${color.accentInk} 55%, transparent) 60%)`,
  },
});

/** What `ShimmerText` draws with: `base`, always, then a map per prop it takes (`ink`), which types that prop. */
export const styles = { base, ink: inkStyles };
