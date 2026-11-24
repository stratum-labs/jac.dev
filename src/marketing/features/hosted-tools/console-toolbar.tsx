import * as stylex from "@stylexjs/stylex";
import { KeyRound } from "lucide-react";

import { toolCallsPage } from "@/marketing/features/hosted-tools/tool-calls-page";
import { MockChip } from "@/ui/mock/mock-chip";
import { MockToolbar } from "@/ui/mock/mock-toolbar";
import { Text } from "@/ui/primitives/text/text";
import { container } from "@/ui/tokens/container.stylex";

/** The tool calls page's bar: its title, the one key every call bills to, and the month's spend where there's room. */
export function ConsoleToolbar() {
  return (
    <MockToolbar>
      <Text as="span" size="sm" weight="medium">
        {toolCallsPage.title}
      </Text>
      <MockChip icon={<KeyRound size={12} aria-hidden />}>{toolCallsPage.key}</MockChip>
      <Text as="span" size="xs" tone="subtle" xstyle={styles.spend}>
        {toolCallsPage.spend}
      </Text>
    </MockToolbar>
  );
}

const styles = stylex.create({
  spend: {
    display: { default: "none", [container.md]: "inline" },
    marginInlineStart: "auto",
    whiteSpace: "nowrap",
  },
});
