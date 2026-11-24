"use client";

import * as stylex from "@stylexjs/stylex";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";

import { styles } from "@/marketing/Features/events/ChatThread/AgentTrace/AgentTrace.styles";
import { EventPopover } from "@/marketing/Features/events/ChatThread/AgentTrace/EventPopover/EventPopover";
import { TraceRow } from "@/marketing/Features/events/ChatThread/AgentTrace/TraceRow";
import type { TraceStep } from "@/marketing/Features/events/chatRun";
import { transition } from "@/ui/motion/transition";
import { Stack } from "@/ui/primitives/Stack/Stack";

/**
 * The agent's steps inline in its reply, joined by a rail, each streaming in
 * below the last. Each is a cursor target (`step-<id>`), and the one being
 * `inspecting` has its event open beneath it.
 */
export function AgentTrace({ steps, inspecting }: { steps: ReadonlyArray<TraceStep>; inspecting?: string }) {
  return (
    <Stack gap="none" position="relative">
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
    </Stack>
  );
}
