import type { AdminRun } from "@/marketing/Features/usage/AdminRun";
import { FinishedEventCard } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/FinishedEventCard";
import { RunLogHead } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/RunLogHead";
import { RunSteps } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/RunSteps";
import { styles } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/RunLogDrawer.styles";
import { Stack } from "@/ui/primitives/Stack/Stack";

/**
 * A run's log, opened beside the usage table: the agent, every step it
 * streamed, and the finished event that closed it, with what it cost and
 * who it's billed to.
 */
export function RunLogDrawer({ run }: { run: AdminRun }) {
  return (
    <Stack gap="sm" height="full" padding="sm" fill="canvas" shadow="float" xstyle={styles.drawer}>
      <RunLogHead run={run} />
      <RunSteps />
      <FinishedEventCard run={run} />
    </Stack>
  );
}
