import { Dialog } from "@base-ui/react/dialog";
import { mergeProps } from "@base-ui/react/merge-props";
import * as stylex from "@stylexjs/stylex";

import type { BarPanelProps } from "@/ui/BarPanel/BarPanel";
import { isMoving } from "@/ui/motion/isMoving";
import { color } from "@/ui/tokens/color.stylex";
import { layer } from "@/ui/tokens/layer.stylex";
import { layout } from "@/ui/tokens/layout.stylex";
import { duration, easing } from "@/ui/tokens/motion.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { shadow } from "@/ui/tokens/shadow.stylex";
import { space } from "@/ui/tokens/space.stylex";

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

const styles = stylex.create({
  // Unseen, and there only so a click beside the panel closes it: the page stays as bright as it was.
  backdrop: { position: "fixed", inset: 0, zIndex: layer.dialog },
  viewport: {
    position: "fixed",
    inset: 0,
    zIndex: layer.dialog,
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    paddingTop: space.section,
    paddingInline: layout.gutter,
  },
  // Frosted, so the page shows faintly through it; tall enough for a page of results beside its preview, and never closer than 48px to the screen's top and bottom.
  popup: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    maxWidth: 940,
    height: "min(580px, calc(100dvh - 96px))",
    overflow: "hidden",
    backgroundColor: color.glass,
    backdropFilter: "blur(24px) saturate(160%)",
    color: color.ink,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: color.lineStrong,
    borderRadius: radius.xl,
    boxShadow: shadow.float,
    opacity: 1,
    transform: "none",
    transitionProperty: "opacity, transform",
    transitionDuration: duration.fast,
    transitionTimingFunction: easing.enter,
  },
  popupAway: { opacity: 0, transform: "translateY(-8px) scale(0.98)" },
});
