import * as stylex from "@stylexjs/stylex";

import { FeatureAgent } from "@/marketing/features/agents/feature-agents";
import { modelTint } from "@/marketing/model-brands/model-tint";
import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

/**
 * An agent's caret in a shared editor, the way a collaborator's shows: a bar
 * where it's typing, flagged with its name, in the colour of its model.
 */
export function AgentCaret({ agent }: { agent: FeatureAgent }) {
  const tint = modelTint(agent.model);
  return (
    <span aria-hidden {...stylex.props(styles.root, styles.tint(tint))}>
      <span {...stylex.props(styles.flag, styles.tint(tint))}>{agent.name}</span>
    </span>
  );
}

const blink = stylex.keyframes({
  "0%, 100%": { opacity: 1 },
  "50%": { opacity: 0.35 },
});

const styles = stylex.create({
  root: {
    position: "relative",
    display: "inline-block",
    width: 2,
    height: 15,
    marginInlineStart: 1,
    verticalAlign: "middle",
    animationName: blink,
    animationDuration: "1s",
    animationIterationCount: "infinite",
  },
  flag: {
    position: "absolute",
    bottom: "100%",
    left: 0,
    paddingInline: space.xxs,
    borderRadius: radius.sm,
    borderEndStartRadius: 0,
    color: color.inverseInk,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    lineHeight: 1.4,
    whiteSpace: "nowrap",
  },
  tint: (backgroundColor: string) => ({ backgroundColor }),
});
