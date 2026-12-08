import type { ReactNode } from "react";

import type { LiveRunTurn } from "@/marketing/Features/usage/UsageBoard/liveRun";
import { RunStep } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/RunTurns/RunStep/RunStep";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** One turn of a run's log: the steps it streamed, then the finished event that closed it. */
export function RunTurn({ steps, finished }: { steps: LiveRunTurn["steps"]; finished: ReactNode }) {
  return (
    <Stack as="li" gap="xxs">
      <Stack as="ol" gap="xxs">
        {steps.map((step) => (
          <RunStep key={step.label} label={step.label} detail={step.detail} />
        ))}
      </Stack>
      {finished}
    </Stack>
  );
}
