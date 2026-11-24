"use client";

import { useRef } from "react";
import * as stylex from "@stylexjs/stylex";

import { DrawerSlide } from "@/marketing/features/usage/drawer-slide";
import { earlierRuns } from "@/marketing/features/usage/earlier-runs";
import { landingRun } from "@/marketing/features/usage/landing-run";
import { ModelUsageChart } from "@/marketing/features/usage/model-usage-chart";
import { RunLogDrawer } from "@/marketing/features/usage/run-log-drawer";
import { RunsList } from "@/marketing/features/usage/runs-list";
import { RunsTableHead } from "@/marketing/features/usage/runs-table-head";
import { UsageToolbar } from "@/marketing/features/usage/usage-toolbar";
import { usageScript } from "@/marketing/features/usage/usage-script";
import { MockCursor } from "@/ui/mock/mock-cursor";
import { useTargetPoint } from "@/ui/mock/use-target-point";
import { useTicker } from "@/ui/motion/use-ticker";
import { space } from "@/ui/tokens/space.stylex";

const FRAME_MS = 1300;

/**
 * The usage page's live part: spend by model, and every run your agents
 * made for your customers, the latest landing as its finished event arrives;
 * a pointer opens its log to see each step, the tokens, the cost, and the
 * customer it's billed to.
 */
export function UsageBoard() {
  const ref = useRef<HTMLDivElement>(null);
  const tick = useTicker(ref, usageScript.length, FRAME_MS);
  const frame = usageScript[tick];
  const at = useTargetPoint(ref, frame.point, tick, { x: 0.35, y: 0.6 });
  return (
    <div ref={ref} {...stylex.props(styles.root)}>
      <UsageToolbar landed={frame.landed} />
      <ModelUsageChart
        models={[landingRun.agent.model, earlierRuns[0].agent.model, earlierRuns[1].agent.model]}
        landed={frame.landed}
        xstyle={styles.chart}
      />
      <RunsTableHead />
      <RunsList
        runs={frame.landed ? [landingRun, ...earlierRuns] : earlierRuns}
        fresh={frame.fresh ? landingRun : undefined}
      />
      <DrawerSlide open={frame.open === true}>
        <RunLogDrawer run={landingRun} />
      </DrawerSlide>
      <MockCursor at={at} pressed={frame.click} />
    </div>
  );
}

const styles = stylex.create({
  // Where the pointer's moves are measured from, and the drawer laid over.
  root: { position: "relative", display: "flex", flexDirection: "column", minHeight: 420 },
  chart: { height: 64, margin: space.sm },
});
