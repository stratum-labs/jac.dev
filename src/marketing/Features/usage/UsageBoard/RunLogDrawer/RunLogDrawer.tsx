import type { AdminRun } from "@/marketing/Features/usage/AdminRun";
import type { LiveRunTurn } from "@/marketing/Features/usage/UsageBoard/liveRun";
import { RunLogHead } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/RunLogHead/RunLogHead";
import { RunTurns } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/RunTurns/RunTurns";
import { styles } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/RunLogDrawer.styles";
import { Stack } from "@/ui/primitives/Stack/Stack";

/**
 * A run's log, opened beside the usage table: the agent, then each turn's
 * steps and the finished event that closed it, the last with what the run
 * cost and who it's billed to.
 */
export function RunLogDrawer({ run, turns }: { run: AdminRun; turns: ReadonlyArray<LiveRunTurn> }) {
  return (
    <Stack gap="sm" height="full" padding="sm" fill="canvas" shadow="float" xstyle={styles.drawer}>
      <RunLogHead run={run} />
      <RunTurns run={run} turns={turns} />
    </Stack>
  );
}
