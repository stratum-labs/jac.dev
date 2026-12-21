import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/code/CodeCard/CodeCardHeader.styles";

type CodeCardHeaderProps = {
  /** Flush tab cells on the left (language switch). */
  tabs?: ReactNode;
  /** Label after the tabs. */
  title?: ReactNode;
  /** Controls on the right: alternates, copy. */
  actions?: ReactNode;
};

/** A code card's header row: tab cells, a title, and actions, ruled off from the code. */
export function CodeCardHeader({ tabs, title, actions }: CodeCardHeaderProps) {
  return (
    <div {...stylex.props(styles.root)}>
      {tabs}
      <div {...stylex.props(styles.title)}>{title}</div>
      {actions && <div {...stylex.props(styles.actions)}>{actions}</div>}
    </div>
  );
}
