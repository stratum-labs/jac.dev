"use client";

import * as stylex from "@stylexjs/stylex";
import * as m from "motion/react-m";

import { styles } from "@/marketing/Features/usage/UsageBoard/ModelUsageChart/ModelUsageChart.styles";
import { modelTint } from "@/marketing/providers/modelTint";
import type { ModelProvider } from "@/marketing/providers/modelProviders";
import { transition } from "@/ui/motion/transition";
import { Stack } from "@/ui/primitives/Stack/Stack";

/**
 * Spend per day as a share of the tallest, the last day today, and each
 * model's part of it, bottom first, in the order of `models`.
 */
const days: ReadonlyArray<readonly [number, number, number]> = [
  [18, 12, 8],
  [24, 16, 12],
  [14, 10, 6],
  [30, 20, 14],
  [22, 14, 10],
  [34, 22, 16],
  [26, 20, 12],
  [18, 14, 8],
  [30, 22, 14],
  [24, 16, 10],
  [36, 26, 16],
  [22, 14, 8],
];

/** How much taller today's bar stands once the live run has finished, as a share of its height before. */
const TODAY_GROWTH = 0.6;

/**
 * Daily spend, 64 pixels tall, each day's bar stacked by the models that ran,
 * in each model's colour. Today's bar grows as the live run spends.
 * @param spent The live run's share of its final spend so far, 0 to 1.
 */
export function ModelUsageChart({
  models,
  spent,
}: {
  models: readonly [ModelProvider["id"], ModelProvider["id"], ModelProvider["id"]];
  spent: number;
}) {
  return (
    <Stack aria-hidden direction="row" align="end" gap="xs" height={64}>
      {days.map((parts, index) => {
        const today = index === days.length - 1;
        return (
          <m.span
            key={index}
            initial={false}
            animate={{ scaleY: today ? 1 + TODAY_GROWTH * spent : 1 }}
            transition={transition.spring}
            {...stylex.props(styles.column, !today && styles.past)}
          >
            {parts.map((share, part) => (
              <span key={models[part]} {...stylex.props(styles.part, styles.size(share, modelTint(models[part], 0.85)))} />
            ))}
          </m.span>
        );
      })}
    </Stack>
  );
}
