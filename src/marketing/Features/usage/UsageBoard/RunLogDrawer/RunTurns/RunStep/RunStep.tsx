import * as stylex from "@stylexjs/stylex";
import { Check } from "lucide-react";

import { styles } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/RunTurns/RunStep/RunStep.styles";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** One step a run streamed, done: what it did, and on what. */
export function RunStep({ label, detail }: { label: string; detail: string }) {
  return (
    <Stack as="li" direction="row" align="center" gap="xs" xstyle={styles.step}>
      <Check size={12} aria-hidden {...stylex.props(styles.check)} />
      <Text as="span" size="xs" leading="inherit" tone="ink" fixed>
        {label}
      </Text>
      <Text as="span" size="xs" leading="inherit" tone="subtle" mono truncate>
        {detail}
      </Text>
    </Stack>
  );
}
