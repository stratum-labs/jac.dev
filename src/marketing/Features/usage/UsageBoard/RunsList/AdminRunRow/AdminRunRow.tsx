import type { AdminRun } from "@/marketing/Features/usage/AdminRun";
import { RunAgentCell } from "@/marketing/Features/usage/UsageBoard/RunsList/AdminRunRow/RunAgentCell/RunAgentCell";
import { styles } from "@/marketing/Features/usage/UsageBoard/RunsList/AdminRunRow/AdminRunRow.styles";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/**
 * One run in the usage table: its id, the agent that ran, the customer it
 * ran for, its tokens, and its cost; lit while `fresh`, just landed. A
 * cursor target (`run-<id>`).
 */
export function AdminRunRow({ run, fresh = false }: { run: AdminRun; fresh?: boolean }) {
  return (
    <Stack
      data-target={`run-${run.id}`}
      direction="row"
      align="center"
      gap="sm"
      height={36}
      paddingInline="sm"
      ruled="bottom"
      fill={fresh ? "accentSoft" : undefined}
      xstyle={styles.row}
    >
      <Text as="span" tone="muted" width={64} fixed>
        {run.id}
      </Text>
      <RunAgentCell agent={run.agent} />
      <Text as="span" tone="muted" truncate grow>
        {run.customer}
      </Text>
      <Text as="span" tone="subtle">
        {run.tokens}
      </Text>
      <Text as="span" tone="ink" align="end" width={56} fixed>
        {run.cost}
      </Text>
    </Stack>
  );
}
