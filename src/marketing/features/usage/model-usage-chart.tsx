"use client";

import * as stylex from "@stylexjs/stylex";
import * as m from "motion/react-m";

import { modelTint } from "@/marketing/model-brands/model-tint";
import type { ModelProvider } from "@/sdk/model-providers";
import { transition } from "@/ui/motion/transition";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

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

/**
 * Daily spend, each day's bar stacked by the models that ran, in each model's
 * colour. Today's bar grows when `landed`.
 */
export function ModelUsageChart({
  models,
  landed,
  xstyle,
}: {
  models: readonly [
    ModelProvider["id"],
    ModelProvider["id"],
    ModelProvider["id"],
  ];
  landed: boolean;
  xstyle?: stylex.StyleXStyles;
}) {
  return (
    <div aria-hidden {...stylex.props(styles.root, xstyle)}>
      {days.map((parts, index) => {
        const today = index === days.length - 1;
        return (
          <m.span
            key={index}
            initial={false}
            animate={{ scaleY: today && landed ? 1.6 : 1 }}
            transition={transition.spring}
            {...stylex.props(styles.column, !today && styles.past)}
          >
            {parts.map((share, part) => (
              <span
                key={models[part]}
                {...stylex.props(
                  styles.part,
                  styles.size(share, modelTint(models[part], 0.85)),
                )}
              />
            ))}
          </m.span>
        );
      })}
    </div>
  );
}

const styles = stylex.create({
  root: { display: "flex", alignItems: "flex-end", gap: space.xs, height: 96 },
  column: {
    display: "flex",
    flexDirection: "column-reverse",
    flexGrow: 1,
    height: "100%",
    justifyContent: "flex-start",
    gap: 2,
    transformOrigin: "bottom",
  },
  // Past days sit back, so today's bar reads first.
  past: { opacity: 0.55 },
  part: { borderRadius: radius.sm },
  size: (percent: number, backgroundColor: string) => ({
    height: `${percent}%`,
    backgroundColor,
  }),
});
