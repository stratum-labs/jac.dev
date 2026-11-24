import * as stylex from "@stylexjs/stylex";

import { footerCopy } from "@/site/footer/footer-copy";
import { StatusDot } from "@/ui/primitives/status-dot/status-dot";
import { Text } from "@/ui/primitives/text/text";
import { space } from "@/ui/tokens/space.stylex";

/** The service's status, as the footer shows it: a sage dot and "All systems normal". */
export function SystemStatus() {
  return (
    <Text as="span" size="xs" tone="subtle" xstyle={styles.root}>
      <StatusDot />
      {footerCopy.status}
    </Text>
  );
}

const styles = stylex.create({
  root: { display: "inline-flex", alignItems: "center", gap: space.xs },
});
