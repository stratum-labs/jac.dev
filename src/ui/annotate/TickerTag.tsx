"use client";

import * as stylex from "@stylexjs/stylex";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";

import { NameTag } from "@/ui/annotate/NameTag";
import { ShimmerText } from "@/ui/annotate/ShimmerText";
import { transition } from "@/ui/motion/transition";

type TickerTagProps = {
  /** The line's lead: a name, or what is going on. */
  label: string;
  /** What the label is about, set after it in the same line. */
  detail?: string;
  /** At work: the tag lights in the accent and its label shimmers. */
  working?: boolean;
  /** In caps, as a name; `false` sets the line as written, as words. */
  caps?: boolean;
};

/**
 * A name tag whose line changes like a ticker: each new line pushes up from
 * below, sending the last up and out through a window one line high.
 */
export function TickerTag({ label, detail, working = false, caps = true }: TickerTagProps) {
  // The whole line, so a new label (or detail) replaces the last.
  const line = detail ? `${label} ${detail}` : label;
  return (
    <span {...stylex.props(styles.window)}>
      <AnimatePresence initial={false} mode="popLayout">
        <m.span
          key={line}
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-110%", opacity: 0 }}
          transition={transition.spring}
          {...stylex.props(styles.line)}
        >
          <NameTag tone={working ? "accent" : "inverse"} xstyle={!caps && styles.asWritten}>
            {working ? <ShimmerText ink="accent">{label}</ShimmerText> : label}
            {detail && ` ${detail}`}
          </NameTag>
        </m.span>
      </AnimatePresence>
    </span>
  );
}

const styles = stylex.create({
  window: { position: "relative", display: "inline-grid", overflow: "hidden" },
  line: { display: "block" },
  asWritten: { textTransform: "none" },
});
