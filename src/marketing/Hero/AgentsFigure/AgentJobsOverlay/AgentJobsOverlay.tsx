"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

import type { AgentsOverlayProps } from "@/marketing/Hero/AgentsFigure/AgentsOverlayProps";
import { HERO_BALL_INDEX } from "@/marketing/Hero/AgentsFigure/AgentJobsOverlay/heroBallIndex";
import type { JobBeat } from "@/marketing/Hero/AgentsFigure/AgentJobsOverlay/AgentJobTag";
import { agentJobs } from "@/marketing/Hero/AgentsFigure/AgentJobsOverlay/agentJobs";
import { AgentJobTags } from "@/marketing/Hero/AgentsFigure/AgentJobsOverlay/AgentJobTags";

/**
 * Plays `beats` one at a time from when `take` changes, holding the last a
 * moment before letting the tag go back to its name. Returns the beat
 * showing, if any. With motion reduced, nothing plays.
 */
function useCurrentBeat(beats: ReadonlyArray<JobBeat>, take: number) {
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

/**
 * The agents' name tags, each agent on its own: nothing plays until a jack
 * is hovered, when that agent's job plays out on its own tag, from its
 * user's message to its outcome, the label of the step it is on shimmering
 * as it works, and a pool of light swelling under it. The ball is only a ball.
 */
export function AgentJobsOverlay({ tracker, active, onPulses }: AgentsOverlayProps) {
  const [run, setRun] = useState<{ agent?: number; take: number }>({ take: 0 });
  const [seen, setSeen] = useState<number>();
  if (active !== seen) {
    setSeen(active);
    if (active !== undefined && active !== HERO_BALL_INDEX) setRun({ agent: active, take: run.take + 1 });
  }
  const job = run.agent === undefined ? [] : agentJobs[run.agent];
  const beat = useCurrentBeat(job, run.take);
  // A fresh pulse under the agent with each step it starts.
  const pulse = beat?.status === "running" ? JSON.stringify([{ piece: run.agent, id: job.indexOf(beat) }]) : "[]";
  useEffect(() => {
    onPulses(JSON.parse(pulse));
  }, [pulse, onPulses]);
  return <AgentJobTags tracker={tracker} agent={beat ? run.agent : undefined} note={beat} />;
}

/**
 * How long each beat holds before the next: about a streamed event's pace,
 * slowed to read; and how long the finished job holds before the tag goes
 * back to its name.
 */
const BEAT_MS = 900;
const HOLD_MS = 2400;
