import type { ReactNode } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { mergeProps } from "@base-ui/react/merge-props";
import * as stylex from "@stylexjs/stylex";

import { isMoving } from "@/ui/motion/isMoving";
import { color } from "@/ui/tokens/color.stylex";
import { layer } from "@/ui/tokens/layer.stylex";
import { layout } from "@/ui/tokens/layout.stylex";
import { duration, easing } from "@/ui/tokens/motion.stylex";

/** What a <BarPanel> holds, and what opens it. */
export type BarPanelProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The panel's accessible name, read as it opens. */
  label: string;
  /** What opens it, a <Dialog.Trigger> kept in the top bar where it's placed. */
  trigger: ReactNode;
  /** What fills it, top to bottom: the panel is a column, and scrolls nothing itself. */
  children: ReactNode;
};

/**
 * A narrow screen's panel, on Base UI's dialog: it fills the screen below the
 * top bar, which stays in view, so a press on the bar or Esc closes it. Focus
 * is held inside and goes back to the trigger after.
 */
export function BarPanel({ open, onOpenChange, label, trigger, children }: BarPanelProps) {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => onOpenChange(next)}>
      {trigger}
      <Dialog.Portal>
        <Dialog.Backdrop {...stylex.props(styles.backdrop)} />
        <Dialog.Popup aria-label={label} render={(props, { transitionStatus }) => <div {...mergeProps(props, stylex.props(styles.panel, isMoving(transitionStatus) && styles.panelAway))} />}>
          {children}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

const styles = stylex.create({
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
