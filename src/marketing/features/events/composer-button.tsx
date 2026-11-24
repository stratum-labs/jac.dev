import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { fillStyles } from "@/ui/styles/fill-styles";
import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";

/** A round icon button in the chat's message box: quiet (attach), or filled with `tone` (send). A picture of one. */
export function ComposerButton({ tone, children }: { tone?: keyof typeof fillStyles; children: ReactNode }) {
  return <span {...stylex.props(styles.root, tone && fillStyles[tone])}>{children}</span>;
}

const styles = stylex.create({
  root: {
    display: "grid",
    placeItems: "center",
    flexShrink: 0,
    width: 28,
    height: 28,
    borderRadius: radius.pill,
    color: color.inkMuted,
  },
});
