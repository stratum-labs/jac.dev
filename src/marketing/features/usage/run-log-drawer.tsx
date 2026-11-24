import * as stylex from "@stylexjs/stylex";

import type { AdminRun } from "@/marketing/features/usage/admin-run";
import { FinishedEventCard } from "@/marketing/features/usage/finished-event-card";
import { RunLogHead } from "@/marketing/features/usage/run-log-head";
import { RunSteps } from "@/marketing/features/usage/run-steps";
import { color } from "@/ui/tokens/color.stylex";
import { shadow } from "@/ui/tokens/shadow.stylex";
import { space } from "@/ui/tokens/space.stylex";

/**
 * A run's log, opened beside the usage table: the agent, every step it
 * streamed, and the finished event that closed it, with what it cost and
 * who it's billed to.
 */
export function RunLogDrawer({ run }: { run: AdminRun }) {
  return (
    <div {...stylex.props(styles.root)}>
      <RunLogHead run={run} />
      <RunSteps />
      <FinishedEventCard run={run} />
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: space.sm,
    height: "100%",
    padding: space.sm,
    borderInlineStartWidth: 1,
    borderInlineStartStyle: "solid",
    borderInlineStartColor: color.line,
    backgroundColor: color.canvas,
    boxShadow: shadow.float,
  },
});
