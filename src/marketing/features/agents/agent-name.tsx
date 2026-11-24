import * as stylex from "@stylexjs/stylex";

import { AgentAvatar } from "@/marketing/features/agents/agent-avatar";
import { FeatureAgent } from "@/marketing/features/agents/feature-agents";
import { modelProviders } from "@/sdk/model-providers";
import { Text } from "@/ui/primitives/text/text";
import { space } from "@/ui/tokens/space.stylex";

/** Who's working: the agent's picture and name, and the model it runs on. */
export function AgentName({ agent }: { agent: FeatureAgent }) {
  const model = modelProviders.find((provider) => provider.id === agent.model);
  return (
    <span {...stylex.props(styles.root)}>
      <AgentAvatar model={agent.model} />
      <Text as="span" size="sm" weight="medium">
        {agent.name}
      </Text>
      <Text as="span" size="xs" tone="subtle">
        {model?.name}
      </Text>
    </span>
  );
}

const styles = stylex.create({
  root: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xs,
    minWidth: 0,
    whiteSpace: "nowrap",
  },
});
