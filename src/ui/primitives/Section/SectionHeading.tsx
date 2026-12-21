import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { Heading } from "@/ui/primitives/Heading/Heading";
import { styles } from "@/ui/primitives/Section/SectionHeading.styles";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

type SectionHeadingProps = {
  title: ReactNode;
  lead?: ReactNode;
  align?: keyof typeof styles.align;
  /** The title's size: a section's (the default), or a step up, as large as a page's. */
  size?: "xl" | "display";
  /** Heading element. Sections default to h2. */
  level?: 2 | 3;
  xstyle?: stylex.StyleXStyles;
};

/** Title and lead paragraph, in the order every section uses. */
export function SectionHeading({
  title,
  lead,
  align = "start",
  size = "xl",
  level = 2,
  xstyle,
}: SectionHeadingProps) {
  return (
    <Stack gap="md" xstyle={[styles.align[align], xstyle]}>
      <Heading level={level} size={size}>
        {title}
      </Heading>
      {lead && (
        <Text size="lg" tone="muted" xstyle={styles.base.lead}>
          {lead}
        </Text>
      )}
    </Stack>
  );
}
