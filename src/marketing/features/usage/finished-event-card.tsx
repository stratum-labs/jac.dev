import * as stylex from "@stylexjs/stylex";

import type { AdminRun } from "@/marketing/features/usage/admin-run";
import { finishedRun } from "@/marketing/features/usage/finished-run";
import { RunBill } from "@/marketing/features/usage/run-bill";
import { Text } from "@/ui/primitives/text/text";
import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

const thousands = new Intl.NumberFormat("en-US");

/** The finished event that closed a run: the run, its tools and tokens, and its bill. The usage cursor lands on it. */
export function FinishedEventCard({ run }: { run: AdminRun }) {
  return (
    <div data-target="finished" {...stylex.props(styles.root)}>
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
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
    padding: space.sm,
    borderRadius: radius.lg,
    backgroundColor: color.accentSoft,
  },
});
