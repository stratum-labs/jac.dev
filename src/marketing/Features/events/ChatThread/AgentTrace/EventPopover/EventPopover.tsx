import { EventField } from "@/marketing/Features/events/ChatThread/AgentTrace/EventPopover/EventField";
import { styles } from "@/marketing/Features/events/ChatThread/AgentTrace/EventPopover/EventPopover.styles";
import type { RunEvent } from "@/marketing/runEvent";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

const FIELDS = ["kind", "label", "detail", "status"] as const satisfies ReadonlyArray<keyof RunEvent>;

/**
 * The event behind a step, as the SDK streams it, opened over the step like
 * a dev tool would: its fields, the ready-made label lit as the one you render.
 */
export function EventPopover({ event }: { event: RunEvent }) {
  return (
    <Stack gap="none" width={248} padding="sm" radius="lg" border="line" fill="canvas" shadow="float" xstyle={styles.panel}>
      <Text as="span" tone="subtle" marginBottom="xxs">
        RunEvent
      </Text>
      {FIELDS.map((name) => {
        const value = event[name];
        return value === undefined ? null : <EventField key={name} name={name} value={value} lit={name === "label"} />;
      })}
    </Stack>
  );
}
