import type { AdminRun } from "@/marketing/Features/usage/AdminRun";
import type { LiveRunTurn } from "@/marketing/Features/usage/UsageBoard/liveRun";
import { FinishedEventCard } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/RunTurns/FinishedEventCard/FinishedEventCard";
import { RunTurn } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/RunTurns/RunTurn";
import { TurnFinished } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/RunTurns/TurnFinished";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** A run's turns in order, each closed by its finished event; the last one's ends the run, with its bill. */
export function RunTurns({ run, turns }: { run: AdminRun; turns: ReadonlyArray<LiveRunTurn> }) {
  return (
    <Stack as="ol" gap="sm">
      {turns.map((turn, index) => (
        <RunTurn
          key={index}
          steps={turn.steps}
          finished={index === turns.length - 1 ? <FinishedEventCard run={run} turns={turns.length} /> : <TurnFinished turn={index + 1} tokens={turn.tokens} costUsd={turn.costUsd} />}
        />
      ))}
    </Stack>
  );
}
