"use client";

import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";

import { transition } from "@/ui/motion/transition";
import { color } from "@/ui/tokens/color.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontSize, lineHeight } from "@/ui/tokens/typography.stylex";

/** A disclosure's answer, opening to its height and closing away. */
export function DisclosurePanel({ id, open, children }: { id: string; open: boolean; children: ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <m.div
          id={id}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={transition.exit}
          {...stylex.props(styles.root)}
        >
          <div {...stylex.props(styles.body)}>{children}</div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

const styles = stylex.create({
  root: { overflow: "hidden" },
  body: {
    paddingBottom: space.lg,
    maxWidth: "64ch",
    color: color.inkMuted,
    fontSize: fontSize.md,
    lineHeight: lineHeight.relaxed,
  },
});
