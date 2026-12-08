import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { Reveal } from "@/ui/motion/Reveal";
import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/**
 * Where a figure section's figure stands, fading in: centred to the right,
 * behind the copy's row, on wide screens, and below the copy on narrow ones.
 * Only the figure takes the pointer; the rest of the stage lets clicks through.
 */
export function FigureStage({ children }: { children: ReactNode }) {
  return (
    <div {...stylex.props(styles.root)}>
      {/* Positioned by this wrapper: Reveal animates its own transform. */}
      <div {...stylex.props(styles.frame)}>
        <Reveal delay={0.1} offset={0}>
          {children}
        </Reveal>
      </div>
    </div>
  );
}

const styles = stylex.create({
  root: {
    position: { default: "relative", [media.md]: "absolute" },
    order: { default: 2, [media.md]: 0 },
    inset: { default: null, [media.md]: 0 },
    pointerEvents: "none",
    paddingBottom: { default: space.xxl, [media.md]: 0 },
  },
  frame: {
    position: { default: "relative", [media.md]: "absolute" },
    top: { default: null, [media.md]: "50%" },
    right: { default: null, [media.md]: 0 },
    width: { default: "100%", [media.md]: "min(60vw, 900px)" },
    maxWidth: { default: 520, [media.md]: "none" },
    marginInline: { default: "auto", [media.md]: 0 },
    transform: { default: null, [media.md]: "translateY(-50%)" },
    // The stage lets clicks through; the figure itself takes drags.
    pointerEvents: "auto",
  },
});
