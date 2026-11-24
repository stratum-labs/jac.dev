"use client";

import * as stylex from "@stylexjs/stylex";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";

import type { TraceStep } from "@/marketing/features/events/chat-run";
import { EventPopover } from "@/marketing/features/events/event-popover";
import { TraceRow } from "@/marketing/features/events/trace-row";
import { transition } from "@/ui/motion/transition";
import { color } from "@/ui/tokens/color.stylex";

/**
 * The agent's steps inline in its reply, joined by a rail, each streaming in
 * below the last. Each is a cursor target (`step-<id>`), and the one being
 * `inspecting` has its event open beneath it.
 */
export function AgentTrace({
  steps,
  inspecting,
}: {
  steps: ReadonlyArray<TraceStep>;
  inspecting?: string;
}) {
  return (
    <div {...stylex.props(styles.root)}>
      {steps.length > 1 && <span aria-hidden {...stylex.props(styles.rail)} />}
      <AnimatePresence initial={false}>
        {steps.map((step) => (
          <m.div
            key={step.id}
            layout="position"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition.spring}
            data-target={`step-${step.id}`}
            {...stylex.props(styles.step)}
          >
            <TraceRow step={step} />
            <AnimatePresence>
              {inspecting === step.id && (
                <m.div
                  initial={{ opacity: 0, y: 4, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, transition: transition.exit }}
                  transition={transition.pop}
                  {...stylex.props(styles.popover)}
                >
                  <EventPopover event={step.event} />
                </m.div>
              )}
            </AnimatePresence>
          </m.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

const styles = stylex.create({
  root: { position: "relative", display: "flex", flexDirection: "column" },
  step: { position: "relative" },
  // Opens above the step, in from its icon, over the steps before it: the
  // last steps sit low in the window, where anything below would be cut off.
  popover: { position: "absolute", bottom: "100%", left: 24, zIndex: 2 },
  // Runs behind the icons, which sit on the page colour and break it.
  rail: {
    position: "absolute",
    top: 14,
    bottom: 14,
    left: 7.5,
    width: 1,
    backgroundColor: color.line,
  },
});
