"use client";

import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";

import { transition } from "@/ui/motion/transition";
import { container } from "@/ui/tokens/container.stylex";

/** A drawer sliding in over the right of the page while `open`, and out again. */
export function DrawerSlide({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <AnimatePresence>
      {open && (
        <m.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24, transition: transition.exit }}
          transition={transition.enter}
          {...stylex.props(styles.root)}
        >
          {children}
        </m.div>
      )}
    </AnimatePresence>
  );
}

const styles = stylex.create({
  root: {
    position: "absolute",
    top: 0,
    bottom: 0,
    insetInlineEnd: 0,
    width: { default: "78%", [container.md]: "56%" },
    zIndex: 2,
  },
});
