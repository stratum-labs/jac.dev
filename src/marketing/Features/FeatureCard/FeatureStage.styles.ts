import * as stylex from "@stylexjs/stylex";

import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

const HEIGHT = 380;

/**
 * The stage clips only its bottom, where the window sinks into the copy; it
 * is free to rise above the card and to cast shadows sideways. The visual is
 * taller than the stage, so the window always runs off its bottom, into the
 * panel's colour faded in from nothing.
 */
export const styles = stylex.create({
  stage: {
    height: HEIGHT,
    paddingInline: { default: space.md, [media.md]: space.xl },
    clipPath: "inset(-200px -200px 0 -200px)",
  },
  visual: { display: "grid", minHeight: HEIGHT + 40 },
  fade: {
    position: "absolute",
    insetInline: 0,
    bottom: 0,
    height: 72,
    maskImage: "linear-gradient(to bottom, transparent, black)",
  },
});
