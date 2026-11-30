import * as stylex from "@stylexjs/stylex";
import { X } from "lucide-react";

import type { AdminRun } from "@/marketing/Features/usage/AdminRun";
import { AgentName } from "@/marketing/Features/agents/AgentName";
import { styles } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/RunLogHead/RunLogHead.styles";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** The top of a run's log drawer: the agent that ran, and the drawer's close. */
export function RunLogHead({ run }: { run: AdminRun }) {
  return (
    <Stack direction="row" align="center" justify="between" gap="xs" overflow="hidden" xstyle={styles.head}>
      <AgentName agent={run.agent} />
      <X size={14} aria-hidden {...stylex.props(styles.close)} />
    </Stack>
  );
}
