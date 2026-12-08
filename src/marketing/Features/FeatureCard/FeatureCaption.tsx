import type { ReactNode } from "react";

import { styles } from "@/marketing/Features/FeatureCard/FeatureCaption.styles";
import { Heading } from "@/ui/primitives/Heading/Heading";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** The caption under a feature card's visual: what you get, and how you get it. */
export function FeatureCaption({ title, lead }: { title: ReactNode; lead: ReactNode }) {
  return (
    <Stack gap="xs" paddingTop="lg" xstyle={styles.inset}>
      <Heading level={3} size="md">
        {title}
      </Heading>
      <Text size="md" tone="muted" maxWidth="48ch">
        {lead}
      </Text>
    </Stack>
  );
}
