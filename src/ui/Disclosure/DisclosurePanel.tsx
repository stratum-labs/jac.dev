"use client";

import type { ReactNode } from "react";
import { Collapsible } from "@base-ui/react/collapsible";
import { mergeProps } from "@base-ui/react/merge-props";
import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { duration, easing } from "@/ui/tokens/motion.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontSize, lineHeight } from "@/ui/tokens/typography.stylex";

/** A disclosure's answer, opening to its height and closing away. */
export function DisclosurePanel({ children }: { children: ReactNode }) {
  return (
    <Collapsible.Panel
      render={(props, { transitionStatus }) => (
        <div {...mergeProps(props, stylex.props(styles.root, transitionStatus !== "idle" && transitionStatus !== undefined && styles.shut))} />
      )}
    >
      <div {...stylex.props(styles.body)}>{children}</div>
    </Collapsible.Panel>
  );
}

const styles = stylex.create({
  // Base UI measures the open panel into --collapsible-panel-height, so the height can transition.
  root: {
    overflow: "hidden",
    height: "var(--collapsible-panel-height)",
    opacity: 1,
    transitionProperty: "height, opacity",
    transitionDuration: duration.base,
    transitionTimingFunction: easing.exit,
  },
  shut: { height: 0, opacity: 0 },
  body: {
    paddingBottom: space.lg,
    maxWidth: "64ch",
    color: color.inkMuted,
    fontSize: fontSize.md,
    lineHeight: lineHeight.relaxed,
  },
});
