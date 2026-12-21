import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/mock/MockTableHead.styles";

/** The labels over a mock table's columns, in small mono type, ruled above and below. A picture of one: hidden from assistive tech. */
export function MockTableHead({ children, xstyle }: { children: ReactNode; xstyle?: stylex.StyleXStyles }) {
  return (
    <div aria-hidden {...stylex.props(styles.root, xstyle)}>
      {children}
    </div>
  );
}
