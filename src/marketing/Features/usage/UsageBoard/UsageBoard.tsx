"use client";

import { useRef } from "react";

import { DrawerSlide } from "@/marketing/Features/usage/UsageBoard/DrawerSlide";
import { earlierRuns } from "@/marketing/Features/usage/UsageBoard/earlierRuns";
import { liveRun } from "@/marketing/Features/usage/UsageBoard/liveRun";
import { ModelUsageChart } from "@/marketing/Features/usage/UsageBoard/ModelUsageChart";
import { RunLogDrawer } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/RunLogDrawer";
import { RunsList } from "@/marketing/Features/usage/UsageBoard/RunsList/RunsList";
import { RunsTableHead } from "@/marketing/Features/usage/UsageBoard/RunsList/RunsTableHead";
import { UsageToolbar } from "@/marketing/Features/usage/UsageBoard/UsageToolbar";
import { usageTimeline } from "@/marketing/Features/usage/UsageBoard/usageTimeline";
import { MockCursor } from "@/ui/mock/MockCursor";
import { useTargetPoint } from "@/ui/mock/useTargetPoint";
import { useTicker } from "@/ui/motion/useTicker";
import { Box } from "@/ui/primitives/Box/Box";
import { Stack } from "@/ui/primitives/Stack/Stack";

const FRAME_MS = 1300;

/**
 * The usage page's live part: spend by model, and every run your agents
 * made for your customers, the latest landing as its finished event arrives;
 * a pointer opens its log to see each step, the tokens, the cost, and the
 * customer it's billed to.
 */
export function UsageBoard() {
  const ref = useRef<HTMLDivElement>(null);
  const tick = useTicker(ref, usageTimeline.length, FRAME_MS);
  const frame = usageTimeline[tick];
  const at = useTargetPoint(ref, frame.point, tick, { x: 0.35, y: 0.6 });
  // Where the pointer's moves are measured from, and the drawer laid over.
  return (
    <Stack ref={ref} gap="none" position="relative" minHeight={420}>
      <UsageToolbar landed={frame.landed} />
      <Box padding="sm">
        <ModelUsageChart models={[liveRun.agent.model, earlierRuns[0].agent.model, earlierRuns[1].agent.model]} landed={frame.landed} />
      </Box>
      <RunsTableHead />
      <RunsList runs={frame.landed ? [liveRun, ...earlierRuns] : earlierRuns} fresh={frame.fresh ? liveRun : undefined} />
      <DrawerSlide open={frame.open === true}>
        <RunLogDrawer run={liveRun} />
      </DrawerSlide>
      <MockCursor at={at} pressed={frame.click} />
    </Stack>
  );
}
