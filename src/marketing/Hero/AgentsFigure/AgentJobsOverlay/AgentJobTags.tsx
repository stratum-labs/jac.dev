import * as stylex from "@stylexjs/stylex";

import { heroAgents } from "@/marketing/Hero/AgentsFigure/heroAgents";
import { styles } from "@/marketing/Hero/AgentsFigure/AgentJobsOverlay/AgentJobTags.styles";
import { AgentJobTag, type JobBeat } from "@/marketing/Hero/AgentsFigure/AgentJobsOverlay/AgentJobTag";
import { pieceBounds } from "@/ui/graphics/SolidStage/tracking/pieceBounds";
import { Pinned } from "@/ui/annotate/Pinned";
import type { StageTrack } from "@/ui/graphics/SolidStage/stageTypes";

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
