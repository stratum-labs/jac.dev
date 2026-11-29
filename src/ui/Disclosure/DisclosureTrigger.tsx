import type { ReactNode } from "react";
import { Collapsible } from "@base-ui/react/collapsible";
import * as stylex from "@stylexjs/stylex";
import { Plus } from "lucide-react";

import { color } from "@/ui/tokens/color.stylex";
import { duration, easing } from "@/ui/tokens/motion.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

type DisclosureTriggerProps = {
  /** Whether its panel is open, which turns the plus to a cross. */
  open: boolean;
  children: ReactNode;
};

/** A disclosure's heading: the question as a full-width button, a plus that turns to a cross when open. */
export function DisclosureTrigger({ open, children }: DisclosureTriggerProps) {
  return (
    <h3>
      <Collapsible.Trigger {...stylex.props(styles.button)}>
        {children}
        <Plus size={16} aria-hidden {...stylex.props(styles.icon, open && styles.iconOpen)} />
      </Collapsible.Trigger>
    </h3>
  );
}

const styles = stylex.create({
  button: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.lg,
    width: "100%",
    paddingBlock: space.lg,
    color: color.ink,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium,
    textAlign: "start",
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
    outlineOffset: 4,
  },
  icon: {
    flexShrink: 0,
    color: color.inkMuted,
    transitionProperty: "transform",
    transitionDuration: duration.base,
    transitionTimingFunction: easing.standard,
  },
  iconOpen: { transform: "rotate(45deg)" },
});
