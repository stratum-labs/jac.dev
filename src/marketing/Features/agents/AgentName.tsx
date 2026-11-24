import { AgentAvatar } from "@/marketing/Features/agents/AgentAvatar";
import type { FeatureAgent } from "@/marketing/Features/agents/featureAgents";
import { modelProviders } from "@/marketing/providers/modelProviders";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** Who's working: the agent's picture and name, and the model it runs on. */
export function AgentName({ agent }: { agent: FeatureAgent }) {
  const model = modelProviders.find((provider) => provider.id === agent.model);
  return (
    <Stack as="span" inline direction="row" align="center" gap="xs">
      <AgentAvatar model={agent.model} />
      <Text as="span" size="sm" weight="medium" nowrap>
        {agent.name}
      </Text>
      <Text as="span" size="xs" tone="subtle" nowrap>
        {model?.name}
      </Text>
    </Stack>
  );
}
