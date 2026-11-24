import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { truncateStyles } from "@/ui/styles/truncate-styles";
import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

/** "2  Define an agent" in a code card's header. */
export function StepTitle({ step, children }: { step: number; children: ReactNode }) {
  return (
    <span {...stylex.props(styles.root)}>
      <span {...stylex.props(styles.number)}>{step}</span>
      <span {...stylex.props(truncateStyles.line, styles.label)}>{children}</span>
    </span>
  );
}

const styles = stylex.create({
  root: { display: "inline-flex", alignItems: "center", gap: space.xs, minWidth: 0 },
  number: {
    display: "grid",
    placeItems: "center",
    width: 20,
    height: 20,
    flexShrink: 0,
    borderRadius: radius.sm,
    backgroundColor: color.surfaceRaised,
    color: color.inkMuted,
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
  },
  label: {
    color: color.ink,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
  },
});
