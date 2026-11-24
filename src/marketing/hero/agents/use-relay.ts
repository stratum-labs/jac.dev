"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

import type { RelayBeat } from "@/marketing/hero/agents/solo-scripts";

/**
 * How long each beat holds before the next: about a streamed event's pace,
 * slowed to read; and how long the finished job holds before the tag goes
 * back to its name.
 */
const BEAT_MS = 900;
const HOLD_MS = 2400;

/** What a tag says as the job leaves it: its line, and whether it is at work, done, or a message. */
export type RelayNote = RelayBeat;

/**
 * Plays `beats` one at a time from when `take` changes, holding the last a
 * moment before letting the tag go back to its name. Returns the beat
 * showing, if any. With motion reduced, nothing plays.
 */
export function useRelay(beats: ReadonlyArray<RelayBeat>, take: number) {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState({ take: 0, at: -1, over: true });
  if (take !== shown.take) setShown({ take, at: 0, over: false });
  useEffect(() => {
    if (reduced || shown.over) return;
    const last = shown.at >= beats.length - 1;
    const timer = setTimeout(() => setShown({ ...shown, at: last ? shown.at : shown.at + 1, over: last }), last ? HOLD_MS : BEAT_MS);
    return () => clearTimeout(timer);
  }, [reduced, shown, beats.length]);
  return reduced || shown.over ? undefined : beats[shown.at];
}
