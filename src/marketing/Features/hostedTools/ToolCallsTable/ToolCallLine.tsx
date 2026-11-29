import type { ReactNode } from "react";
import { toolPrice } from "@/billing/toolPrice";
import * as stylex from "@stylexjs/stylex";
import { ChevronRight, FileText, Globe, PlayCircle } from "lucide-react";

import type { Product } from "@/billing/pricing";
import { AgentAvatar } from "@/marketing/Features/agents/AgentAvatar";
import { styles } from "@/marketing/Features/hostedTools/ToolCallsTable/ToolCallLine.styles";
import type { ToolCall } from "@/marketing/Features/hostedTools/toolCallsLog";
import { Spinner } from "@/ui/icons/Spinner";
import { Box } from "@/ui/primitives/Box/Box";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

const icons: Record<ToolCall["tool"], ReactNode> = {
  search: <Globe size={13} />,
  fetch: <FileText size={13} />,
  watch: <PlayCircle size={13} />,
};

/**
 * A tool call's line in the table: a chevron that turns when it's `open`, the
 * tool, what it was called with, the agent that called it and how long it
 * took (once there's room), and what it cost once `done`. A cursor target
 * (`call-<tool>`).
 */
export function ToolCallLine({
  call,
  product,
  done,
  open,
}: {
  call: ToolCall;
  product: Product;
  done: boolean;
  open: boolean;
}) {
  return (
    <Stack data-target={`call-${call.tool}`} direction="row" align="center" gap="xs" height={36} paddingInline="sm" xstyle={styles.line}>
      <ChevronRight size={12} aria-hidden {...stylex.props(styles.chevron, open && styles.chevronOpen)} />
      <Stack as="span" inline direction="row" align="center" gap="xxs" width={104} fixed>
        {icons[call.tool]}
        {product.tool}
      </Stack>
      <Text as="span" tone="muted" truncate grow>
        {call.input}
      </Text>
      <Box as="span" width={18} xstyle={styles.agent}>
        <AgentAvatar model={call.agent.model} size="sm" />
      </Box>
      <Text as="span" tone="subtle" align="end" width={44} xstyle={styles.took}>
        {done ? call.took : ""}
      </Text>
      <Text as="span" align="end" width={48} fixed>
        {done ? toolPrice(product).perCall : <Spinner />}
      </Text>
    </Stack>
  );
}
