import type { ReactNode } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { mergeProps } from "@base-ui/react/merge-props";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/BarPanel/BarPanel.styles";
import { isMoving } from "@/ui/motion/isMoving";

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
