import { TraceIcon } from "@/marketing/Features/events/ChatThread/AgentTrace/TraceIcon";
import { TraceText } from "@/marketing/Features/events/ChatThread/AgentTrace/TraceText";
import type { TraceStep } from "@/marketing/Features/events/chatRun";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** One step of the agent's trace: what it did, and on what site. */
export function TraceRow({ step }: { step: TraceStep }) {
  return (
    <Stack direction="row" align="center" gap="sm" minHeight={28}>
      <TraceIcon step={step.step} status={step.event.status} />
      <TraceText step={step} />
    </Stack>
  );
}
