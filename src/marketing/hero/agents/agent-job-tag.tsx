"use client";

import * as stylex from "@stylexjs/stylex";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";

import type { JobBeat } from "@/marketing/hero/agents/agent-jobs";
import { NameTag } from "@/ui/annotate/name-tag";
import { ShimmerText } from "@/ui/annotate/shimmer-text";
import { transition } from "@/ui/motion/transition";

type RelayTagProps = {
  name: string;
  /** What it is on, if anything: shown in place of its name. */
  note?: JobBeat;
};

/**
 * An agent's name tag that carries its job: while it works, its name gives
 * way to what it is on, one streamed step (or message) at a time, in the
 * brand's colour while at work with the step's label shimmering, ticked once
 * done. Each new line pushes up from below, sending the last up and out, as
 * a ticker does; when the job is over, the name comes back the same way.
 */
export function AgentJobTag({ name, note }: RelayTagProps) {
  const working = note?.status === "running";
  const label = note ? `${note.status === "done" ? "✓ " : ""}${note.note}` : name;
  const detail = note?.detail;
  // The whole line, so a new step (or detail) replaces the last.
  const text = detail ? `${label} ${detail}` : label;
  return (
    <span {...stylex.props(styles.window)}>
      <AnimatePresence initial={false} mode="popLayout">
        <m.span
          key={text}
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-110%", opacity: 0 }}
          transition={transition.spring}
          {...stylex.props(styles.line)}
        >
          <NameTag tone={working ? "accent" : "inverse"} xstyle={note && styles.note}>
            {working ? <ShimmerText ink="accent">{label}</ShimmerText> : label}
            {detail && ` ${detail}`}
          </NameTag>
        </m.span>
      </AnimatePresence>
    </span>
  );
}

const styles = stylex.create({
  // One line high: lines coming and going are cut off at its edges.
  window: { position: "relative", display: "inline-grid", overflow: "hidden" },
  line: { display: "block" },
  // What an agent is on reads as words, not shouted as a name is.
  note: { textTransform: "none" },
});
