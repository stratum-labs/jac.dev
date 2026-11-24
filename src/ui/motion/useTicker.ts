"use client";

import { type RefObject, useEffect, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

/**
 * Steps through `count` states every `intervalMs` while `ref` is on screen.
 * Holds at the last state when the user prefers reduced motion, so the
 * finished picture is what they see.
 */
export function useTicker(ref: RefObject<Element | null>, count: number, intervalMs: number) {
  const inView = useInView(ref, { margin: "-15% 0px" });
  const reduced = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const timer = setInterval(() => setTick((value) => (value + 1) % count), intervalMs);
    return () => clearInterval(timer);
  }, [inView, reduced, count, intervalMs]);

  return reduced ? count - 1 : tick;
}
