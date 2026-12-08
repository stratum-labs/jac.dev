import * as stylex from "@stylexjs/stylex";

import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/**
 * The section keeps room above the panel for the deck to rise into. The panel
 * stacks on a phone and splits once there is room; it clips only its foot,
 * rounded, so the deck can rise above it.
 */
export const styles = stylex.create({
  section: (peek: number) => ({ paddingTop: { default: space.section, [media.md]: `calc(${space.section} + ${peek}px)` } }),
  panel: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1fr)", [media.md]: "minmax(0, 5fr) minmax(0, 6fr)" },
    minHeight: { default: null, [media.md]: 480 },
    clipPath: "inset(-400px -400px 0 -400px round 0 0 20px 20px)",
  },
});
