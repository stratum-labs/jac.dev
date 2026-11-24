import * as stylex from "@stylexjs/stylex";

import { AgentAvatar } from "@/marketing/features/agents/agent-avatar";
import { featureAgents } from "@/marketing/features/agents/feature-agents";
import { cloudService } from "@/marketing/features/bridge/cloud-service";
import { RunningChip } from "@/marketing/features/bridge/running-chip";
import { MockToolbar } from "@/ui/mock/mock-toolbar";
import { Text } from "@/ui/primitives/text/text";
import { container } from "@/ui/tokens/container.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The agent's service at the top of the cloud console: the agent, its name, its region where there's room, and that it's running. */
export function ServiceToolbar() {
  return (
    <MockToolbar xstyle={styles.root}>
      <AgentAvatar model={featureAgents.coding.model} />
      <Text as="span" size="sm" weight="medium">
        {cloudService.name}
      </Text>
      <Text as="span" size="xs" tone="subtle" mono xstyle={styles.region}>
        {cloudService.region}
      </Text>
      <RunningChip xstyle={styles.running} />
    </MockToolbar>
  );
}

const styles = stylex.create({
  root: { paddingInline: space.md },
  region: { display: { default: "none", [container.md]: "inline" } },
  running: { marginInlineStart: "auto" },
});
