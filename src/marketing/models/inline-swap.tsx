"use client";

import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";

import { useNamedModel } from "@/marketing/models/use-named-model";
import { transition } from "@/ui/motion/transition";

type InlineSwapProps = {
  before: ReactNode;
  /** What reads until a model is chosen. */
  words: ReactNode;
  /** What reads in their place for each model, once chosen. */
  chosen: ReadonlyArray<ReactNode>;
  after: ReactNode;
};

/**
 * Running text with some of its words given over to the chosen model's:
 * they fade out and its words fade in, in the flow of the sentence, wrapping
 * with it. The text always takes the room of its longest wording, laid
 * unseen under it, so choosing another never moves what follows.
 */
export function InlineSwap({ before, words, chosen, after }: InlineSwapProps) {
  const { model } = useNamedModel();
  const shown = model === undefined ? words : chosen[model];
  return (
    <span {...stylex.props(styles.stack)}>
      {[words, ...chosen].map((wording, index) => (
        <span key={index} aria-hidden {...stylex.props(styles.layer, styles.unseen)}>
          {before}
          {wording}
          {after}
        </span>
      ))}
      <span {...stylex.props(styles.layer)}>
        {before}
        <AnimatePresence initial={false} mode="wait">
          <m.span
            key={model}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: transition.exit }}
            transition={transition.enter}
          >
            {shown}
          </m.span>
        </AnimatePresence>
        {after}
      </span>
    </span>
  );
}

const styles = stylex.create({
  // Every wording in one cell, so the cell is as tall as the tallest.
  stack: { display: "grid" },
  layer: { gridRow: 1, gridColumn: 1 },
  unseen: { visibility: "hidden" },
});
