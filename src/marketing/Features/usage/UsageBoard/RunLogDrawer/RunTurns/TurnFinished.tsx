import { finishedRun } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/RunTurns/finishedRun";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

const thousands = new Intl.NumberFormat("en-US");

/** The finished event that closed one turn before the last: the run's tokens and cost so far, which the next turn's replace. The cost keeps its room; the tokens give way. */
export function TurnFinished({ turn, tokens, costUsd }: { turn: number; tokens: number; costUsd: number }) {
  return (
    <Stack direction="row" align="center" gap="xs" paddingInline="xs" radius="sm" fill="raised">
      <Text as="span" size="xs" tone="muted" fixed>
        {finishedRun.turnLabel(turn)}
      </Text>
      <Text as="span" size="xs" tone="subtle" mono truncate grow>
        {thousands.format(tokens)} tokens
      </Text>
      <Text as="span" size="xs" tone="muted" mono fixed>
        ${costUsd.toFixed(4)}
      </Text>
    </Stack>
  );
}
