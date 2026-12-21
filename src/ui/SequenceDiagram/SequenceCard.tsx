

import { styles } from "@/ui/SequenceDiagram/SequenceCard.styles";
import { Box } from "@/ui/primitives/Box/Box";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** A message's card: its title on a tinted strip, then the lines it carries, in mono. */
export function SequenceCard({ title, lines }: { title: string; lines: ReadonlyArray<string> }) {
  return (
    <Box radius="md" border="strong" fill="canvas" overflow="hidden" xstyle={styles.card}>
      <Text as="div" size="xs" weight="medium" paddingInline="sm" paddingBlock="xs" fill="surface" ruled="bottom">
        {title}
      </Text>
      <Stack gap="xxs" paddingInline="sm" paddingBlock="xs">
        {lines.map((line) => (
          <Text key={line} size="xs" tone="muted" mono xstyle={styles.line}>
            {line}
          </Text>
        ))}
      </Stack>
    </Box>
  );
}
