import * as stylex from "@stylexjs/stylex";

import { AgentAvatar } from "@/marketing/features/agents/agent-avatar";
import { modelProviders, type ModelProvider } from "@/sdk/model-providers";
import { Text } from "@/ui/primitives/text/text";
import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The model the agent runs on, as the message box shows it: its mark and name in a pill. */
export function ModelPill({ model }: { model: ModelProvider["id"] }) {
  const name = modelProviders.find((provider) => provider.id === model)?.name;
  return (
    <span {...stylex.props(styles.root)}>
      <AgentAvatar model={model} size="sm" />
      <Text as="span" size="xs" tone="muted">
        {name}
      </Text>
    </span>
  );
}

const styles = stylex.create({
  root: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xxs,
    paddingBlock: space.xxs,
    paddingInlineStart: space.xxs,
    paddingInlineEnd: space.xs,
    borderRadius: radius.pill,
    backgroundColor: color.surface,
  },
});
