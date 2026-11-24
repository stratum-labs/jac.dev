"use client";

import { type ReactNode, useRef, useState } from "react";
import * as stylex from "@stylexjs/stylex";
import * as m from "motion/react-m";

import { transition } from "@/ui/motion/transition";
import { useCycle } from "@/ui/motion/use-cycle";
import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";

type CardStackProps = {
  /** Cards in order. Usually Server Components passed through. */
  cards: ReadonlyArray<{ id: string; label: string; content: ReactNode }>;
  /** How much of each card behind the front one shows above it, in px. */
  peek?: number;
  intervalMs?: number;
  xstyle?: stylex.StyleXStyles;
};

const VISIBLE = 3;

/**
 * A live deck: the front card is readable, the next ones peek out above it,
 * and the deck advances on its own while on screen (pausing on hover or focus).
 * Clicking a peeking card brings it to the front.
 */
export function CardStack({ cards, peek = 44, intervalMs = 5200, xstyle }: CardStackProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [active, select] = useCycle(ref, cards.length, intervalMs, paused);

  return (
    <div
      ref={ref}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      {...stylex.props(styles.root, xstyle)}
    >
      {cards.map((card, index) => {
        const depth = (index - active + cards.length) % cards.length;
        const shown = Math.min(depth, VISIBLE - 1);
        return (
          <m.div
            key={card.id}
            initial={false}
            animate={{
              y: (VISIBLE - 1 - shown) * peek,
              scale: 1 - shown * 0.045,
              opacity: depth < VISIBLE ? 1 : 0,
            }}
            transition={transition.spring}
            {...stylex.props(styles.card, styles.layer(cards.length - depth))}
          >
            <div inert={depth !== 0} {...stylex.props(styles.content, depth !== 0 && styles.behind)}>
              {card.content}
            </div>
            {depth !== 0 && depth < VISIBLE && (
              <button
                type="button"
                aria-label={`Show ${card.label}`}
                onClick={() => select(index)}
                {...stylex.props(styles.peek)}
              />
            )}
          </m.div>
        );
      })}
    </div>
  );
}

const styles = stylex.create({
  root: { position: "relative" },
  card: {
    position: "absolute",
    inset: 0,
    transformOrigin: "50% 0%",
  },
  layer: (z: number) => ({ zIndex: z }),
  content: { height: "100%" },
  behind: { filter: "saturate(0.6)" },
  peek: {
    position: "absolute",
    inset: 0,
    cursor: "pointer",
    borderRadius: radius.lg,
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
  },
});
