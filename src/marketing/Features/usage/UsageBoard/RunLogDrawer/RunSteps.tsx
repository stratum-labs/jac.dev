import { liveRunLog } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/liveRunLog";
import { RunStep } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/RunStep";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** Every step the live run streamed, in order. */
export function RunSteps() {
  return (
    <Stack as="ol" gap="xxs">
      {liveRunLog.map((step) => (
        <RunStep key={step.label} label={step.label} detail={step.detail} />
      ))}
    </Stack>
  );
}
