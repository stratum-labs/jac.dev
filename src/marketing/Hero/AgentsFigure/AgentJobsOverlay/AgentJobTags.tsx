import * as stylex from "@stylexjs/stylex";

import { heroAgents } from "@/marketing/Hero/AgentsFigure/heroAgents";
import { styles } from "@/marketing/Hero/AgentsFigure/AgentJobsOverlay/AgentJobTags.styles";
import { AgentJobTag, type JobBeat } from "@/marketing/Hero/AgentsFigure/AgentJobsOverlay/AgentJobTag";
import { FollowingPin } from "@/ui/annotate/FollowingPin";
import { pieceBounds } from "@/ui/graphics/SolidStage/tracking/pieceBounds";
import type { StageTracker } from "@/ui/graphics/SolidStage/tracking/StageTracker";

/** The top left of the `index`th piece's box on screen, where its tag hangs from. */
function topLeft(tracker: StageTracker, index: number) {
  const { left, top } = pieceBounds(tracker.pieces[index]);
  return { x: left, y: top };
}

/**
 * Each agent's name tag, hung from the top left of its jack and following it
 * as it falls, the one at work (`agent`) carrying what it is on (`note`) in
 * place of its name. They show once the drop has settled.
 */
export function AgentJobTags({ tracker, agent, note }: { tracker: StageTracker; agent?: number; note?: JobBeat }) {
  return heroAgents.map(({ name }, index) => (
    <FollowingPin key={name} subscribe={tracker.subscribe} place={() => topLeft(tracker, index)} align="bottom-left" xstyle={styles.tag}>
      <span {...stylex.props(styles.enter)}>
        <AgentJobTag name={name} note={index === agent ? note : undefined} />
      </span>
    </FollowingPin>
  ));
}
