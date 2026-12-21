import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/mock/MockChip.styles";

type MockChipProps = {
  icon?: ReactNode;
  children: ReactNode;
  tone?: keyof typeof styles.tone;
  xstyle?: stylex.StyleXStyles;
};

/** A pill of app status, like "Paused" or "$5 / 1k requests". */
export function MockChip({ icon, children, tone = "neutral", xstyle }: MockChipProps) {
  return (
    <span {...stylex.props(styles.base.root, styles.tone[tone], xstyle)}>
      {icon}
      {children}
    </span>
  );
}
