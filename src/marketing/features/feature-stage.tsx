import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

const HEIGHT = 380;

/** The top of a feature card, where its visual stands: free to rise above the card, sinking at the foot into the card's colour. */
export function FeatureStage({ children, xstyle }: { children: ReactNode; xstyle?: stylex.StyleXStyles }) {
  return (
    <div {...stylex.props(styles.root, xstyle)}>
      <div {...stylex.props(styles.visual)}>{children}</div>
      <div aria-hidden {...stylex.props(styles.fade)} />
    </div>
  );
}

const styles = stylex.create({
  root: {
    position: "relative",
    height: HEIGHT,
    paddingInline: { default: space.md, [media.md]: space.xl },
    // Clips only the bottom, where the window sinks into the copy; it is free
    // to rise above the card and to cast shadows sideways.
    clipPath: "inset(-200px -200px 0 -200px)",
  },
  // Taller than the stage, so the window always runs off its bottom.
  visual: { position: "relative", display: "grid", minHeight: HEIGHT + 40 },
  fade: {
    position: "absolute",
    insetInline: 0,
    bottom: 0,
    height: 72,
    // The panel's colour, faded in from nothing, so the visual sinks into it.
    backgroundColor: color.surface,
    maskImage: "linear-gradient(to bottom, transparent, black)",
    pointerEvents: "none",
  },
});
