import { styles } from "@/marketing/Features/events/ChatThread/AgentTrace/EventPopover/EventField.styles";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** One field of an event as a dev tool shows it: its key and quoted value, lit when it's the one to look at. */
export function EventField({ name, value, lit }: { name: string; value: string; lit: boolean }) {
  return (
    <Stack as="span" direction="row" gap="xs" paddingInline="xxs" radius="sm" overflow="hidden" fill={lit ? "accentWash" : undefined} xstyle={styles.field}>
      <Text as="span" tone="muted" width={48} fixed nowrap>
        {name}
      </Text>
      <Text as="span" tone="accent" truncate>
        &quot;{value}&quot;
      </Text>
    </Stack>
  );
}
