import { Dialog } from "@base-ui/react/dialog";
import { mergeProps } from "@base-ui/react/merge-props";
import * as stylex from "@stylexjs/stylex";

import type { BarPanelProps } from "@/ui/BarPanel/BarPanel";
import { styles } from "@/ui/CommandPalette/shell/CommandDialog.styles";
import { isMoving } from "@/ui/motion/isMoving";

/** A <CommandPalette> on a wide screen: a frosted panel high over the page, a click beside it closing it. It takes what a <BarPanel> does, so the palette opens in either. */
export function CommandDialog({ open, onOpenChange, label, trigger, children }: BarPanelProps) {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => onOpenChange(next)}>
      {trigger}
      <Dialog.Portal>
        <Dialog.Backdrop {...stylex.props(styles.backdrop)} />
        <Dialog.Viewport {...stylex.props(styles.viewport)}>
          <Dialog.Popup aria-label={label} render={(props, { transitionStatus }) => <div {...mergeProps(props, stylex.props(styles.popup, isMoving(transitionStatus) && styles.popupAway))} />}>
            {children}
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
