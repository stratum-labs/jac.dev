import { AgentAvatar } from "@/marketing/Features/agents/AgentAvatar";
import type { AdminRun } from "@/marketing/Features/usage/AdminRun";
import { styles } from "@/marketing/Features/usage/UsageBoard/RunsList/AdminRunRow/RunAgentCell/RunAgentCell.styles";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** The agent a run belongs to, in its row: its model's mark, and its name once the table has room. */
export function RunAgentCell({ agent }: { agent: AdminRun["agent"] }) {
  return (
    <Stack as="span" inline direction="row" align="center" gap="xxs" fixed>
      <AgentAvatar model={agent.model} size="sm" />
      <Text as="span" tone="ink" xstyle={styles.slug}>
        {agent.slug}
      </Text>
    </Stack>
  );
}
