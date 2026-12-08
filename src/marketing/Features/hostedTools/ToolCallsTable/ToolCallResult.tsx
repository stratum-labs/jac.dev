"use client";

import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";

import { styles } from "@/marketing/Features/hostedTools/ToolCallsTable/ToolCallResult.styles";
import { transition } from "@/ui/motion/transition";

/** What a tool call handed back, opening under its line while `open`, in line with the tool's name. */
export function ToolCallResult({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <m.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: transition.exit }}
          transition={transition.enter}
          {...stylex.props(styles.result)}
        >
          {children}
        </m.div>
      )}
    </AnimatePresence>
  );
}
