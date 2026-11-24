"use client";

import { type RefObject, useEffect, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

/**
 * Advances through `count` items every `intervalMs` while `ref` is on screen
 * and not `paused`. Returns the index and a setter; choosing an item restarts
 * the timer so it gets its full turn. Never auto-advances for reduced motion.
 */
export function useCycle(ref: RefObject<Element | null>, count: number, intervalMs: number, paused: boolean) {
  const inView = useInView(ref, { margin: "-15% 0px" });
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!inView || reduced || paused) return;
    const timer = setTimeout(() => setIndex((value) => (value + 1) % count), intervalMs);
    return () => clearTimeout(timer);
  }, [inView, reduced, paused, count, intervalMs, index]);

  return [index, setIndex] as const;
}
