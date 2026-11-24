"use client";

import { useEffect, useState } from "react";

import type { AgentsOverlayProps } from "@/marketing/hero/agents/agents-overlay-props";
import { HERO_BALL } from "@/marketing/hero/agents/hero-ball";
import { soloScripts } from "@/marketing/hero/agents/solo-scripts";
import { RelayTags } from "@/marketing/hero/agents/relay-tags";
import { useRelay } from "@/marketing/hero/agents/use-relay";

/**
 * The agents' name tags, each agent on its own: nothing plays until a jack
 * is hovered, when that agent's job plays out on its own tag, from its
 * user's message to its outcome, the label of the step it is on shimmering
 * as it works, and a pool of light swelling under it. The ball is only a ball.
 */
export function SoloOverlay({ track, active, onPulses }: AgentsOverlayProps) {
  const [run, setRun] = useState({ agent: -1, take: 0 });
  const [seen, setSeen] = useState(-1);
  if (active !== seen) {
    setSeen(active);
    if (active >= 0 && active !== HERO_BALL) setRun({ agent: active, take: run.take + 1 });
  }
  const beat = useRelay(run.agent >= 0 ? soloScripts[run.agent] : [], run.take);
  // A fresh pulse under the agent with each step it starts.
  const pulse = beat?.status === "running" ? JSON.stringify([{ piece: run.agent, id: soloScripts[run.agent].indexOf(beat) }]) : "[]";
  useEffect(() => {
    onPulses(JSON.parse(pulse));
  }, [pulse, onPulses]);
  return <RelayTags track={track} agent={beat ? run.agent : -1} note={beat} />;
}
