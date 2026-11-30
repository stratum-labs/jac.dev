"use client";

import * as m from "motion/react-m";

import { AdminRunRow } from "@/marketing/Features/usage/UsageBoard/RunsList/AdminRunRow/AdminRunRow";
import type { AdminRun } from "@/marketing/Features/usage/AdminRun";
import { transition } from "@/ui/motion/transition";

/** The usage page's runs, newest first, a new one dropping in at the top and the rest moving down; the run whose id is `fresh` lit as a turn of it logs. */
export function RunsList({ runs, fresh }: { runs: ReadonlyArray<AdminRun>; fresh?: string }) {
  return runs.map((run) => (
    <m.div
      key={run.id}
      layout="position"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={transition.spring}
    >
      <AdminRunRow run={run} fresh={run.id === fresh} />
    </m.div>
  ));
}
