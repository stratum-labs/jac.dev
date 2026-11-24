import * as stylex from "@stylexjs/stylex";
import { X } from "lucide-react";

import type { AdminRun } from "@/marketing/features/usage/admin-run";
import { AgentName } from "@/marketing/features/agents/agent-name";
import { color } from "@/ui/tokens/color.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The top of a run's log drawer: the agent that ran, and the drawer's close. */
export function RunLogHead({ run }: { run: AdminRun }) {
  return (
    <div {...stylex.props(styles.root)}>
      <AgentName agent={run.agent} />
      <X size={14} aria-hidden {...stylex.props(styles.close)} />
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.xs,
    minWidth: 0,
    overflow: "hidden",
  },
  close: { flexShrink: 0, color: color.inkSubtle },
});
