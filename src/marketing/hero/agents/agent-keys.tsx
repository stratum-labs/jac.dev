"use client";

import * as stylex from "@stylexjs/stylex";

import { heroAgents } from "@/marketing/hero/agents/hero-agents";
import { heroCopy } from "@/marketing/hero/hero-copy";

/**
 * One unseen button per agent, so a keyboard can pick what the pointer
 * would: focusing one plays that agent's job, as hovering its jack would.
 * `onPick` gets the agent's piece, or -1 as focus leaves.
 */
export function AgentKeys({ onPick }: { onPick: (index: number) => void }) {
  return (
    <div {...stylex.props(styles.root)}>
      {heroAgents.map((agent, index) => (
        <button key={agent.name} type="button" onFocus={() => onPick(index)} onBlur={() => onPick(-1)} {...stylex.props(styles.key)}>
          {heroCopy.showAgent(agent.name)}
        </button>
      ))}
    </div>
  );
}

const styles = stylex.create({
  root: { pointerEvents: "auto" },
  key: {
    position: "absolute",
    width: 1,
    height: 1,
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
  },
});
