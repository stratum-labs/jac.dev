import * as stylex from "@stylexjs/stylex";

import type { FeatureAgent } from "@/marketing/Features/agents/featureAgents";
import { styles } from "@/marketing/Features/bridge/EditorWindow/EditedFile/AgentCaret.styles";
import { modelTint } from "@/marketing/providers/modelTint";

/**
 * An agent's caret in a shared editor, the way a collaborator's shows: a bar
 * where it's typing, flagged with its name, in the colour of its model.
 */
export function AgentCaret({ agent }: { agent: FeatureAgent }) {
  const tint = modelTint(agent.model);
  return (
    <span aria-hidden {...stylex.props(styles.caret, styles.tint(tint))}>
      <span {...stylex.props(styles.flag, styles.tint(tint))}>{agent.name}</span>
    </span>
  );
}
