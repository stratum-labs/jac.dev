import * as stylex from "@stylexjs/stylex";

import { AgentAvatar } from "@/marketing/features/agents/agent-avatar";
import { featureAgents } from "@/marketing/features/agents/feature-agents";
import { color } from "@/ui/tokens/color.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

/** Who made the edit, at the end of the changed line: the coding agent, through str_replace. */
export function EditSignature() {
  return (
    <span {...stylex.props(styles.root)}>
      <AgentAvatar model={featureAgents.coding.model} size="sm" />
      str_replace
    </span>
  );
}

const styles = stylex.create({
  root: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xxs,
    color: color.inkMuted,
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
  },
});
