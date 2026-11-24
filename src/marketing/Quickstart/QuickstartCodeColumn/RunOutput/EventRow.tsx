import type * as stylex from "@stylexjs/stylex";

import { StatusMark } from "@/marketing/Quickstart/QuickstartCodeColumn/RunOutput/StatusMark";
import type { RunEvent } from "@/marketing/runEvent";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

type EventRowProps = {
  event: RunEvent;
  /** Show the raw event kind on the right. */
  showKind?: boolean;
  xstyle?: stylex.StyleXStyles;
};

/** One streamed event, drawn the way an app built on JAC would render it. */
export function EventRow({ event, showKind = true, xstyle }: EventRowProps) {
  return (
    <Stack direction="row" align="center" gap="sm" minHeight={36} xstyle={xstyle}>
      <StatusMark status={event.status} />
      <Text as="span" size="sm" weight="medium" tone="ink" fixed>
        {event.label}
      </Text>
      {event.detail && (
        <Text as="span" size="xs" tone="muted" mono truncate>
          {event.detail}
        </Text>
      )}
      {showKind && (
        <Text as="span" size="xs" tone="subtle" mono fixed push="end" paddingStart="sm">
          {event.kind}
        </Text>
      )}
    </Stack>
  );
}
