"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";

import { EventRow } from "@/marketing/Quickstart/QuickstartCodeColumn/RunOutput/EventRow";
import type { RunEvent } from "@/marketing/runEvent";

/** The events a run has streamed so far, a row each, each easing in as it arrives. */
export function StreamedEvents({ events }: { events: ReadonlyArray<RunEvent> }) {
  return (
    <AnimatePresence initial={false}>
      {events.map((event, index) => (
        <m.div
          // Keyed by position: a row flipping running -> done updates in place.
          key={index}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          <EventRow event={event} />
        </m.div>
      ))}
    </AnimatePresence>
  );
}
