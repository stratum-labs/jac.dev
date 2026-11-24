import { AgentAvatar } from "@/marketing/Features/agents/AgentAvatar";
import { featureAgents } from "@/marketing/Features/agents/featureAgents";
import { cloudService } from "@/marketing/Features/bridge/CloudConsole/cloudService";
import { RunningChip } from "@/marketing/Features/bridge/CloudConsole/ServiceToolbar/RunningChip";
import { styles } from "@/marketing/Features/bridge/CloudConsole/ServiceToolbar/ServiceToolbar.styles";
import { MockToolbar } from "@/ui/mock/MockToolbar";
import { Text } from "@/ui/primitives/Text/Text";

/** The agent's service at the top of the cloud console: the agent, its name, its region where there's room, and that it's running. */
export function ServiceToolbar() {
  return (
    <MockToolbar xstyle={styles.bar}>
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
