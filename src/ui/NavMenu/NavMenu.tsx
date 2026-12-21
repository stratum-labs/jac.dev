"use client";

import { type ReactNode, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import * as stylex from "@stylexjs/stylex";

import { BarPanel } from "@/ui/BarPanel/BarPanel";
import { MenuIcon } from "@/ui/NavMenu/MenuIcon";
import { VisuallyHidden } from "@/ui/primitives/VisuallyHidden/VisuallyHidden";
import { color } from "@/ui/tokens/color.stylex";
import { layout } from "@/ui/tokens/layout.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { duration, easing } from "@/ui/tokens/motion.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

type NavMenuProps = {
  /** The button's accessible name, and the panel's. */
  label: string;
  /** The close button's name: it's there for screen readers, Esc or a tap on the bar above closing it for everyone else. */
  closeLabel: string;
  /** The links it lists: following one closes it. */
  children: ReactNode;
};

/** Whether a click inside the panel landed on a link, which is leaving it for another page. */
function followsLink(target: EventTarget): boolean {
  return target instanceof Element && target.closest("a") !== null;
}

/**
 * A site's links on a narrow screen: a bare two-line button in the top bar opens
 * them in a <BarPanel>, the button turning to a cross. From `media.md`, where
 * they have a column of their own, the button is gone.
 */
export function NavMenu({ label, closeLabel, children }: NavMenuProps) {
  const [open, setOpen] = useState(false);
  return (
    <BarPanel
      open={open}
      onOpenChange={setOpen}
      label={label}
      trigger={
        <Dialog.Trigger aria-label={label} {...stylex.props(styles.trigger)}>
          <MenuIcon open={open} />
        </Dialog.Trigger>
      }
    >
      <div
        onClick={(event) => {
          if (followsLink(event.target)) setOpen(false);
        }}
        {...stylex.props(styles.links)}
      >
        <Dialog.Close render={<VisuallyHidden as="button" />}>{closeLabel}</Dialog.Close>
        {children}
      </div>
    </BarPanel>
  );
}

const styles = stylex.create({
  trigger: {
    display: { default: "inline-flex", [media.md]: "none" },
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    color: { default: color.inkMuted, ":hover": color.ink },
    cursor: "pointer",
    transitionProperty: "color",
    transitionDuration: duration.fast,
    transitionTimingFunction: easing.standard,
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
    outlineOffset: 2,
  },
  // The panel holds still; its list scrolls.
  links: {
    flexGrow: 1,
    minHeight: 0,
    overflowY: "auto",
    overscrollBehavior: "contain",
    paddingBlock: space.lg,
    paddingInline: layout.gutter,
  },
});
