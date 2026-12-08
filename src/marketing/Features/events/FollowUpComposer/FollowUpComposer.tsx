import { ArrowUp, Plus } from "lucide-react";

import { ComposerButton } from "@/marketing/Features/events/FollowUpComposer/ComposerButton";
import { styles } from "@/marketing/Features/events/FollowUpComposer/FollowUpComposer.styles";
import { ModelPill } from "@/marketing/Features/events/FollowUpComposer/ModelPill";
import type { ModelProvider } from "@/marketing/providers/modelProviders";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/**
 * The message box at the foot of the chat: its hint, the model the agent
 * runs on, and send. A picture of one: nothing here is focusable.
 */
export function FollowUpComposer({ hint, model }: { hint: string; model: ModelProvider["id"] }) {
  return (
    <Stack aria-hidden direction="row" align="center" gap="xs" padding="xs" radius="pill" border="line" xstyle={styles.box}>
      <ComposerButton>
        <Plus size={14} />
      </ComposerButton>
      <Text as="span" size="sm" tone="subtle" grow nowrap>
        {hint}
      </Text>
      <ModelPill model={model} />
      <ComposerButton tone="inverse">
        <ArrowUp size={14} />
      </ComposerButton>
    </Stack>
  );
}
