import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";
import { ChevronRight, FileText, Globe, PlayCircle } from "lucide-react";

import type { Product } from "@/billing/pricing";
import { AgentAvatar } from "@/marketing/features/agents/agent-avatar";
import type { ToolCall } from "@/marketing/features/hosted-tools/tool-calls-log";
import { Spinner } from "@/ui/icons/spinner";
import { truncateStyles } from "@/ui/styles/truncate-styles";
import { color } from "@/ui/tokens/color.stylex";
import { container } from "@/ui/tokens/container.stylex";
import { duration } from "@/ui/tokens/motion.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

const icons: Record<ToolCall["tool"], ReactNode> = {
  search: <Globe size={13} />,
  fetch: <FileText size={13} />,
  watch: <PlayCircle size={13} />,
};

/**
 * A tool call's line in the table: a chevron that turns when it's `open`, the
 * tool, what it was called with, the agent that called it and how long it
 * took (once there's room), and what it cost once `done`. A cursor target
 * (`call-<tool>`).
 */
export function ToolCallLine({
  call,
  product,
  done,
  open,
}: {
  call: ToolCall;
  product: Product;
  done: boolean;
  open: boolean;
}) {
  return (
    <div data-target={`call-${call.tool}`} {...stylex.props(styles.root)}>
      <ChevronRight size={12} aria-hidden {...stylex.props(styles.chevron, open && styles.chevronOpen)} />
      <span {...stylex.props(styles.tool)}>
        {icons[call.tool]}
        {product.tool}
      </span>
      <span {...stylex.props(truncateStyles.line, styles.input)}>{call.input}</span>
      <span {...stylex.props(styles.wide, styles.agent)}>
        <AgentAvatar model={call.agent.model} size="sm" />
      </span>
      <span {...stylex.props(styles.wide, styles.took)}>{done ? call.took : ""}</span>
      <span {...stylex.props(styles.cost)}>
        {done ? `$${(product.perThousand / 1000).toFixed(3)}` : <Spinner />}
      </span>
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "center",
    gap: space.xs,
    height: 36,
    paddingInline: space.sm,
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
    whiteSpace: "nowrap",
  },
  chevron: {
    flexShrink: 0,
    color: color.inkSubtle,
    transitionProperty: "transform",
    transitionDuration: duration.fast,
  },
  chevronOpen: { transform: "rotate(90deg)" },
  tool: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xxs,
    flexShrink: 0,
    width: 104,
    color: color.ink,
  },
  input: { flexGrow: 1, color: color.inkMuted },
  // Who called it and how long it took, once the table has room for them.
  wide: { display: { default: "none", [container.md]: "inline-flex" } },
  agent: { width: 18 },
  took: { width: 44, justifyContent: "flex-end", color: color.inkSubtle },
  cost: {
    display: "inline-flex",
    justifyContent: "flex-end",
    flexShrink: 0,
    width: 48,
    color: color.ink,
  },
});
