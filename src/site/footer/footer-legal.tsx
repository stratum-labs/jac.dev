import * as stylex from "@stylexjs/stylex";

import { footerCopy } from "@/site/footer/footer-copy";
import { SystemStatus } from "@/site/footer/system-status";
import { Text } from "@/ui/primitives/text/text";
import { color } from "@/ui/tokens/color.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The footer's last line, ruled off: the copyright, and the service's status. */
export function FooterLegal() {
  return (
    <div {...stylex.props(styles.root)}>
      <Text size="xs" tone="subtle">
        {footerCopy.copyright}
      </Text>
      <SystemStatus />
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.md,
    marginTop: space.xxxl,
    paddingTop: space.lg,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: color.line,
  },
});
