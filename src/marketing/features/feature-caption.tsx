import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { Heading } from "@/ui/primitives/heading/heading";
import { Text } from "@/ui/primitives/text/text";
import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The caption under a feature card's visual: what you get, and how you get it. */
export function FeatureCaption({ title, lead }: { title: ReactNode; lead: ReactNode }) {
  return (
    <div {...stylex.props(styles.root)}>
      <Heading level={3} size="md">
        {title}
      </Heading>
      <Text tone="muted" xstyle={styles.lead}>
        {lead}
      </Text>
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: space.xs,
    paddingTop: space.lg,
    paddingInline: { default: space.lg, [media.md]: space.xl },
    paddingBottom: { default: space.lg, [media.md]: space.xl },
  },
  lead: { maxWidth: "48ch" },
});
