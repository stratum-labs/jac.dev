"use client";

import { heroAgents } from "@/marketing/Hero/AgentsFigure/heroAgents";
import { heroCopy } from "@/marketing/Hero/heroCopy";
import { Box } from "@/ui/primitives/Box/Box";
import { VisuallyHidden } from "@/ui/primitives/VisuallyHidden/VisuallyHidden";

/**
 * One unseen button per agent, so a keyboard can pick what the pointer
 * would: focusing one plays that agent's job, as hovering its jack would.
 * `onPick` gets the agent's piece, or undefined as focus leaves.
 */
export function AgentFocusButtons({ onPick }: { onPick: (index: number | undefined) => void }) {
  return (
    <Box pointer="auto">
      {heroAgents.map((agent, index) => (
        <VisuallyHidden key={agent.name} as="button" type="button" onFocus={() => onPick(index)} onBlur={() => onPick(undefined)}>
          {heroCopy.showAgent(agent.name)}
        </VisuallyHidden>
      ))}
    </Box>
  );
}
