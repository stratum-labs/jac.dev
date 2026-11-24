import * as stylex from "@stylexjs/stylex";

import { heroAgents } from "@/marketing/hero/agents/hero-agents";
import { pieceBounds } from "@/marketing/hero/agents/piece-bounds";
import { AgentJobTag } from "@/marketing/hero/agents/agent-job-tag";
import type { JobBeat } from "@/marketing/hero/agents/agent-jobs";
import { Pinned } from "@/ui/annotate/pinned";
import type { StageTrack } from "@/ui/graphics/solid-stage/stage-types";
import { duration, easing } from "@/ui/tokens/motion.stylex";

const appear = stylex.keyframes({ from: { opacity: 0, transform: "translateY(4px)" }, to: { opacity: 1, transform: "none" } });

/**
 * Each agent's name tag, hung from the top left of its jack, the one at work
 * (`agent`) carrying what it is on (`note`) in place of its name. They show
 * once the drop has settled.
 */
export function AgentJobTags({ track, agent, note }: { track: StageTrack; agent?: number; note?: JobBeat }) {
  return heroAgents.map(({ name }, index) => {
    const piece = track.pieces[index];
    if (!piece) return null;
    const { left, top } = pieceBounds(piece);
    return (
      <Pinned key={name} x={left} y={top} align="bottom-left" xstyle={styles.tag}>
        <span {...stylex.props(styles.enter)}>
          <AgentJobTag name={name} note={index === agent ? note : undefined} />
        </span>
      </Pinned>
    );
  });
}

const styles = stylex.create({
  tag: { paddingBottom: 4 },
  // Fades in by itself, so the fade never holds the tag's own placement.
  enter: {
    display: "block",
    animationName: appear,
    animationDuration: duration.slow,
    animationDelay: "2.6s",
    animationFillMode: "both",
    animationTimingFunction: easing.enter,
  },
});
