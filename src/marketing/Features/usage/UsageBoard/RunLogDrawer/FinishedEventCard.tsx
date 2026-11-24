import type { AdminRun } from "@/marketing/Features/usage/AdminRun";
import { finishedRun } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/finishedRun";
import { RunBill } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/RunBill";
import { styles } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/FinishedEventCard.styles";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

const thousands = new Intl.NumberFormat("en-US");

/** The finished event that closed a run: the run, its tools and tokens, and its bill. The usage cursor lands on it. */
export function FinishedEventCard({ run }: { run: AdminRun }) {
  return (
    <Stack data-target="finished" padding="sm" radius="lg" fill="accentSoft" xstyle={styles.card}>
      <Text as="span" size="xs" weight="medium">
        {finishedRun.label}{" "}
        <Text as="span" size="xs" tone="subtle" mono>
          {run.id}
        </Text>
      </Text>
      <Text as="span" size="xs" tone="muted" mono>
        {finishedRun.tools} tools · {thousands.format(finishedRun.tokens)} tokens
      </Text>
      <RunBill customer={run.customer} costUsd={finishedRun.costUsd} />
    </Stack>
  );
}
