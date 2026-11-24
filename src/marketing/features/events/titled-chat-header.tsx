import * as stylex from "@stylexjs/stylex";
import { Check } from "lucide-react";

import { AgentName } from "@/marketing/features/agents/agent-name";
import { FeatureAgent } from "@/marketing/features/agents/feature-agents";
import { Spinner } from "@/ui/icons/spinner";
import { MockChip } from "@/ui/mock/mock-chip";
import { color } from "@/ui/tokens/color.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The chat's title bar, named: the agent and its model, and whether it is working. */
export function TitledChatHeader({
  agent,
  working,
}: {
  agent: FeatureAgent;
  working: boolean;
}) {
  return (
    <div {...stylex.props(styles.root)}>
      <AgentName agent={agent} />
      <MockChip
        tone={working ? "accent" : "neutral"}
        icon={working ? <Spinner /> : <Check size={12} aria-hidden />}
        xstyle={styles.status}
      >
        {working ? "Working" : "Done"}
      </MockChip>
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "center",
    gap: space.xs,
    height: 48,
    paddingInline: space.md,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.line,
  },
  status: { marginInlineStart: "auto" },
});
