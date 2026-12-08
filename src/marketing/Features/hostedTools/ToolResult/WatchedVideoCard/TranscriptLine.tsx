import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** One line of a video's transcript, stamped by when it's said. */
export function TranscriptLine({ at, line }: { at: string; line: string }) {
  return (
    <Stack as="li" direction="row" align="baseline" gap="xs">
      <Text as="span" size="xs" tone="accent" mono leading="inherit" fixed>
        {at}
      </Text>
      <Text as="span" size="xs" tone="muted" truncate>
        {line}
      </Text>
    </Stack>
  );
}
