"use client";

import { useRef } from "react";
import * as stylex from "@stylexjs/stylex";

import { chatInspections } from "@/marketing/features/events/chat-inspections";
import { chatRun } from "@/marketing/features/events/chat-run";
import { ChatThread } from "@/marketing/features/events/chat-thread";
import { researchChat } from "@/marketing/features/events/research-chat";
import { FollowUpComposer } from "@/marketing/features/events/follow-up-composer";
import { TitledChatHeader } from "@/marketing/features/events/titled-chat-header";
import { MockCursor } from "@/ui/mock/mock-cursor";
import { MockWindow } from "@/ui/mock/mock-window";
import { useTargetPoint } from "@/ui/mock/use-target-point";
import { useTicker } from "@/ui/motion/use-ticker";

const FRAME_MS = 1200;

/**
 * A research chat in your app, every part of it real: the question, the
 * agent's thinking and tool calls streaming in as labeled steps, then its
 * answer. Then a pointer opens steps to show the typed event each label
 * came from.
 */
export function ResearchChatViz() {
  const ref = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tick = useTicker(ref, chatRun.length + chatInspections.length, FRAME_MS);
  const frame = chatRun[Math.min(tick, chatRun.length - 1)];
  const inspection = chatInspections[tick - chatRun.length];
  const at = useTargetPoint(
    stage,
    inspection && `step-${inspection.step}`,
    tick,
    { x: 0.4, y: 0.55 },
  );

  return (
    <MockWindow address={researchChat.address} ref={ref}>
      <div ref={stage} {...stylex.props(styles.stage)}>
        <TitledChatHeader
          agent={researchChat.agent}
          working={!frame.finished}
        />
        <ChatThread
          steps={frame.steps}
          replyLines={frame.replyLines}
          inspecting={inspection?.open ? inspection.step : undefined}
        />
        <FollowUpComposer
          hint={researchChat.composer}
          model={researchChat.agent.model}
        />
        <MockCursor at={at} pressed={inspection?.click} />
      </div>
    </MockWindow>
  );
}

const styles = stylex.create({
  // Where the pointer's moves are measured from.
  stage: { position: "relative", display: "flex", flexDirection: "column" },
});
