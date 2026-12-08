import { AgentAvatar } from "@/marketing/Features/agents/AgentAvatar";
import { featureAgents } from "@/marketing/Features/agents/featureAgents";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** Who made the edit, at the end of the changed line: the coding agent, through str_replace. */
export function EditSignature() {
  return (
    <Stack as="span" inline direction="row" align="center" gap="xxs">
      <AgentAvatar model={featureAgents.coding.model} size="sm" />
      <Text as="span" size="xs" tone="muted" mono>
        str_replace
      </Text>
    </Stack>
  );
}
