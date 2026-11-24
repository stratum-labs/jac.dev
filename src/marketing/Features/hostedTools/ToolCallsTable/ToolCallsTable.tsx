"use client";

import { type ReactNode, useRef } from "react";

import { productById } from "@/billing/productById";
import { ToolCallRow } from "@/marketing/Features/hostedTools/ToolCallsTable/ToolCallRow";
import { toolCallsLog } from "@/marketing/Features/hostedTools/toolCallsLog";
import { toolCallsTimeline } from "@/marketing/Features/hostedTools/ToolCallsTable/toolCallsTimeline";
import { MockCursor } from "@/ui/mock/MockCursor";
import { useTargetPoint } from "@/ui/mock/useTargetPoint";
import { useTicker } from "@/ui/motion/useTicker";
import { Box } from "@/ui/primitives/Box/Box";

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
  // Where the pointer's moves are measured from, tall enough for the call it opens.
  return (
    <Box ref={ref} position="relative" minHeight={340}>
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
    </Box>
  );
}
