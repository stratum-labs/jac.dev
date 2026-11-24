import * as stylex from "@stylexjs/stylex";

import { AgentAvatar } from "@/marketing/features/agents/agent-avatar";
import type { AdminRun } from "@/marketing/features/usage/admin-run";
import { color } from "@/ui/tokens/color.stylex";
import { container } from "@/ui/tokens/container.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The agent a run belongs to, in its row: its model's mark, and its name once the table has room. */
export function RunAgentCell({ agent }: { agent: AdminRun["agent"] }) {
  return (
    <span {...stylex.props(styles.root)}>
      <AgentAvatar model={agent.model} size="sm" />
      <span {...stylex.props(styles.slug)}>{agent.slug}</span>
    </span>
  );
}

const styles = stylex.create({
  root: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xxs,
    flexShrink: 0,
    color: color.ink,
  },
  slug: { display: { default: "none", [container.md]: "inline" } },
});
