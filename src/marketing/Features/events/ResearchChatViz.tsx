"use client";

import { useRef } from "react";

import { ChatThread } from "@/marketing/Features/events/ChatThread/ChatThread";
import { FollowUpComposer } from "@/marketing/Features/events/FollowUpComposer/FollowUpComposer";
import { TitledChatHeader } from "@/marketing/Features/events/TitledChatHeader";
import { chatInspections } from "@/marketing/Features/events/chatInspections";
import { chatRun } from "@/marketing/Features/events/chatRun";
import { researchChat } from "@/marketing/Features/events/researchChat";
import { MockCursor } from "@/ui/mock/MockCursor";
import { MockWindow } from "@/ui/mock/MockWindow";
import { useTargetPoint } from "@/ui/mock/useTargetPoint";
import { useTicker } from "@/ui/motion/useTicker";
import { Stack } from "@/ui/primitives/Stack/Stack";

const FRAME_MS = 1200;

/**
 * A research chat in your app, every part of it real: the question, the
 * agent's thinking and tool calls streaming in as labeled steps, then its
 * answer. Then a pointer opens steps to show the typed event each label
 * came from. The pointer's moves are measured from the window's body.
 */
export function ResearchChatViz() {
  const ref = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tick = useTicker(ref, chatRun.length + chatInspections.length, FRAME_MS);
  const frame = chatRun[Math.min(tick, chatRun.length - 1)];
  const inspection = chatInspections[tick - chatRun.length];
  const at = useTargetPoint(stage, inspection && `step-${inspection.step}`, tick, { x: 0.4, y: 0.55 });

  return (
    <MockWindow address={researchChat.address} ref={ref}>
      <Stack ref={stage} gap="none" position="relative">
        <TitledChatHeader agent={researchChat.agent} working={!frame.finished} />
        <ChatThread steps={frame.steps} replyLines={frame.replyLines} inspecting={inspection?.open ? inspection.step : undefined} />
        <FollowUpComposer hint={researchChat.composer} model={researchChat.agent.model} />
        <MockCursor at={at} pressed={inspection?.click} />
      </Stack>
    </MockWindow>
  );
}
