import { KeyRound } from "lucide-react";

import { styles } from "@/marketing/Features/hostedTools/ConsoleToolbar.styles";
import { toolCallsPage } from "@/marketing/Features/hostedTools/toolCallsPage";
import { MockChip } from "@/ui/mock/MockChip";
import { MockToolbar } from "@/ui/mock/MockToolbar";
import { Text } from "@/ui/primitives/Text/Text";

/** The tool calls page's bar: its title, the one key every call bills to, and the month's spend where there's room. */
export function ConsoleToolbar() {
  return (
    <MockToolbar>
      <Text as="span" size="sm" weight="medium">
        {toolCallsPage.title}
      </Text>
      <MockChip icon={<KeyRound size={12} aria-hidden />}>{toolCallsPage.key}</MockChip>
      <Text as="span" size="xs" tone="subtle" nowrap push="end" xstyle={styles.spend}>
        {toolCallsPage.spend}
      </Text>
    </MockToolbar>
  );
}
