"use client";

import { type ReactNode, useRef } from "react";
import * as stylex from "@stylexjs/stylex";

import { productById } from "@/billing/product-by-id";
import { ToolCallRow } from "@/marketing/features/hosted-tools/tool-call-row";
import { toolCallsLog } from "@/marketing/features/hosted-tools/tool-calls-log";
import { toolCallsTimeline } from "@/marketing/features/hosted-tools/tool-calls-timeline";
import { MockCursor } from "@/ui/mock/mock-cursor";
import { useTargetPoint } from "@/ui/mock/use-target-point";
import { useTicker } from "@/ui/motion/use-ticker";

const FRAME_MS = 1300;

/**
 * The run's tool calls landing in the table one by one, then a pointer
 * opening them to show what each handed back: `results`, by tool.
 */
export function ToolCallsTable({ results }: { results: Record<string, ReactNode> }) {
  const ref = useRef<HTMLDivElement>(null);
  const tick = useTicker(ref, toolCallsTimeline.length, FRAME_MS);
  const frame = toolCallsTimeline[tick];
  const at = useTargetPoint(ref, frame.point && `call-${frame.point}`, tick, { x: 0.3, y: 0.6 });
  return (
    <div ref={ref} {...stylex.props(styles.root)}>
      {toolCallsLog.slice(0, frame.landed + 1).map((call, index) => (
        <ToolCallRow
          key={call.tool}
          call={call}
          product={productById(call.tool)}
          done={index < frame.landed}
          open={frame.open === call.tool}
        >
          {results[call.tool]}
        </ToolCallRow>
      ))}
      <MockCursor at={at} pressed={frame.click} />
    </div>
  );
}

const styles = stylex.create({
  // Where the pointer's moves are measured from, tall enough for the call it opens.
  root: { position: "relative", minHeight: 340 },
});
