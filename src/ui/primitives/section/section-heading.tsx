import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { Heading } from "@/ui/primitives/heading/heading";
import { Stack } from "@/ui/primitives/stack/stack";
import { Text } from "@/ui/primitives/text/text";

type SectionHeadingProps = {
  title: ReactNode;
  lead?: ReactNode;
  align?: keyof typeof alignStyles;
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
    <Stack gap="md" xstyle={[alignStyles[align], xstyle]}>
      <Heading level={level} size={size}>
        {title}
      </Heading>
      {lead && (
        <Text size="lg" tone="muted" xstyle={styles.lead}>
          {lead}
        </Text>
      )}
    </Stack>
  );
}

const styles = stylex.create({
  lead: { maxWidth: "52ch" },
});

const alignStyles = stylex.create({
  start: { alignItems: "flex-start", textAlign: "start" },
  center: { alignItems: "center", textAlign: "center" },
});
