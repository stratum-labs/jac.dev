import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/primitives/Eyebrow/Eyebrow.styles";

type EyebrowProps = {
  children: ReactNode;
  tone?: keyof typeof styles.tone;
  xstyle?: stylex.StyleXStyles;
};

/** Monospace kicker above a heading. */
export function Eyebrow({ children, tone = "muted", xstyle }: EyebrowProps) {
  return <p {...stylex.props(styles.base.root, styles.tone[tone], xstyle)}>{children}</p>;
}
