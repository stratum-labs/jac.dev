"use client";

import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";

import { styles } from "@/marketing/Features/usage/UsageBoard/DrawerSlide/DrawerSlide.styles";
import { transition } from "@/ui/motion/transition";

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
          {...stylex.props(styles.drawer)}
        >
          {children}
        </m.div>
      )}
    </AnimatePresence>
  );
}
