import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { Text } from "@/ui/primitives/text/text";

/** A CTA row's words: its title over a detail line. */
export function CtaRowCopy({ title, detail }: { title: ReactNode; detail: string }) {
  return (
    <span {...stylex.props(styles.root)}>
      <Text as="span" size="sm" weight="medium" xstyle={styles.title}>
        {title}
      </Text>
      <Text as="span" size="xs" tone="muted">
        {detail}
      </Text>
    </span>
  );
}

const styles = stylex.create({
  root: { display: "flex", flexDirection: "column", gap: 2, flexGrow: 1, minWidth: 0 },
  title: { color: "inherit", overflowWrap: "anywhere" },
});
