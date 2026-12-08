import type { ReactNode } from "react";

import { styles } from "@/marketing/Cta/CtaRowCopy.styles";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** A CTA row's words: its title over a detail line. */
export function CtaRowCopy({ title, detail }: { title: ReactNode; detail: string }) {
  return (
    <Stack as="span" gap="none" grow xstyle={styles.lines}>
      <Text as="span" size="sm" weight="medium" xstyle={styles.title}>
        {title}
      </Text>
      <Text as="span" size="xs" tone="muted">
        {detail}
      </Text>
    </Stack>
  );
}
