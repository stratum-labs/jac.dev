"use client";

import { useRef } from "react";

import { DrawerSlide } from "@/marketing/Features/usage/UsageBoard/DrawerSlide/DrawerSlide";
import { earlierRuns } from "@/marketing/Features/usage/UsageBoard/earlierRuns";
import { liveRun } from "@/marketing/Features/usage/UsageBoard/liveRun";
import { ModelUsageChart } from "@/marketing/Features/usage/UsageBoard/ModelUsageChart/ModelUsageChart";
import { RunLogDrawer } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/RunLogDrawer";
import { RunsList } from "@/marketing/Features/usage/UsageBoard/RunsList/RunsList";
import { RunsTableHead } from "@/marketing/Features/usage/UsageBoard/RunsTableHead/RunsTableHead";
import { UsageToolbar } from "@/marketing/Features/usage/UsageBoard/UsageToolbar/UsageToolbar";
import { usageTimeline } from "@/marketing/Features/usage/UsageBoard/usageTimeline";
import { MockCursor } from "@/ui/mock/MockCursor";
import { useTargetPoint } from "@/ui/mock/useTargetPoint";
import { useTicker } from "@/ui/motion/useTicker";
import { Box } from "@/ui/primitives/Box/Box";
import { Stack } from "@/ui/primitives/Stack/Stack";

const FRAME_MS = 1300;

/**
 * The usage page's live part: spend by model, and every run your agents
 * made for your customers. The live run's row lands with its first turn and
 * takes each later turn's totals in place of the last; once it ends, a
 * pointer opens its log to see each turn, the tokens, the cost, and the
 * customer it's billed to.
 */
export function UsageBoard() {
  const ref = useRef<HTMLDivElement>(null);
  const tick = useTicker(ref, usageTimeline.length, FRAME_MS);
  const frame = usageTimeline[tick];
  const at = useTargetPoint(ref, frame.point, tick, { x: 0.35, y: 0.6 });
  const turns = liveRun.turns.length;
  const runs = frame.logged ? [liveRun.rowAfter(frame.logged), ...earlierRuns] : earlierRuns;
  // Where the pointer's moves are measured from, and the drawer laid over.
  return (
    <Stack ref={ref} gap="none" position="relative" minHeight={420}>
      <UsageToolbar done={frame.logged === turns} />
      <Box padding="sm">
        <ModelUsageChart models={[liveRun.agent.model, earlierRuns[0].agent.model, earlierRuns[1].agent.model]} spent={frame.logged / turns} />
      </Box>
      <RunsTableHead />
      <RunsList runs={runs} fresh={frame.fresh ? liveRun.id : undefined} />
      <DrawerSlide open={frame.open === true}>
        <RunLogDrawer run={liveRun.rowAfter(turns)} turns={liveRun.turns} />
      </DrawerSlide>
      <MockCursor at={at} pressed={frame.click} />
    </Stack>
  );
}
