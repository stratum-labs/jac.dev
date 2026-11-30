import type { AdminRun } from "@/marketing/Features/usage/AdminRun";
import { finishedRun } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/RunTurns/finishedRun";
import { RunBill } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/RunTurns/FinishedEventCard/RunBill";
import { styles } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/RunTurns/FinishedEventCard/FinishedEventCard.styles";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** The finished event of a run's last turn, which ends the run: its turns and tokens, and its bill. The usage cursor lands on it. */
export function FinishedEventCard({ run, turns }: { run: AdminRun; turns: number }) {
  return (
    <Stack data-target="finished" padding="sm" radius="lg" fill="accentSoft" xstyle={styles.card}>
      <Text as="span" size="xs" weight="medium">
        {finishedRun.label}{" "}
        <Text as="span" size="xs" tone="subtle" mono>
          {run.id}
        </Text>
      </Text>
      <Text as="span" size="xs" tone="muted" mono>
        {turns} turns · {run.tokens} tokens
      </Text>
      <RunBill customer={run.customer} cost={run.cost} />
    </Stack>
  );
}
