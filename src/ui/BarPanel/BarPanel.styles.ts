import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { layer } from "@/ui/tokens/layer.stylex";
import { layout } from "@/ui/tokens/layout.stylex";
import { duration, easing } from "@/ui/tokens/motion.stylex";

/** What `BarPanel` draws with. */
export const styles = stylex.create({
  // Unseen, and there only so a press on the bar above the panel closes it.
  backdrop: { position: "fixed", inset: 0, zIndex: layer.dialog },
  // Its foot kept above the home indicator.
  panel: {
    position: "fixed",
    top: layout.bar,
    insetInline: 0,
    bottom: 0,
    zIndex: layer.dialog,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    paddingBottom: "env(safe-area-inset-bottom, 0px)",
    backgroundColor: color.canvas,
    color: color.ink,
    outline: "none",
    opacity: 1,
    transform: "none",
    transitionProperty: "opacity, transform",
    transitionDuration: duration.fast,
    transitionTimingFunction: easing.enter,
  },
  panelAway: { opacity: 0, transform: "translateY(-8px)" },
});
