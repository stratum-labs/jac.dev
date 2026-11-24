"use client";

import * as stylex from "@stylexjs/stylex";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";

import { cloudLogs } from "@/marketing/features/bridge/cloud-logs";
import { LogLine } from "@/marketing/features/bridge/log-line";
import { transition } from "@/ui/motion/transition";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

/** The service's log growing a line at a time, up to bridge frame `frame`, each line easing in. */
export function ServiceLogs({ frame }: { frame: number }) {
  return (
    <div {...stylex.props(styles.root)}>
      <AnimatePresence initial={false}>
        {cloudLogs
          .filter((log) => log.from <= frame)
          .map((log) => (
            <m.div
              key={log.level}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={transition.enter}
            >
              <LogLine log={log} />
            </m.div>
          ))}
      </AnimatePresence>
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
    minHeight: 104,
    paddingBlock: space.xs,
    paddingInline: space.md,
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
  },
});
