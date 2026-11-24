import { AgentAvatar } from "@/marketing/Features/agents/AgentAvatar";
import { type ModelProvider, modelProviders } from "@/marketing/providers/modelProviders";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** The model the agent runs on, as the message box shows it: its mark and name in a pill. */
export function ModelPill({ model }: { model: ModelProvider["id"] }) {
  const name = modelProviders.find((provider) => provider.id === model)?.name;
  return (
    <Stack as="span" inline direction="row" align="center" gap="xxs" paddingBlock="xxs" paddingStart="xxs" paddingEnd="xs" radius="pill" fill="surface">
      <AgentAvatar model={model} size="sm" />
      <Text as="span" size="xs" tone="muted">
        {name}
      </Text>
    </Stack>
  );
}
