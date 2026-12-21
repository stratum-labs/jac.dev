import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/code/CodeCard/CodeCard.styles";
import { CodeCardHeader } from "@/ui/code/CodeCard/CodeCardHeader";

type CodeCardProps = {
  /** Flush tab cells on the left of the header (language switch). */
  tabs?: ReactNode;
  /** Label after the tabs. */
  title?: ReactNode;
  /** Controls on the right of the header: alternates, copy. */
  actions?: ReactNode;
  children: ReactNode;
  xstyle?: stylex.StyleXStyles;
};

/** Editor card: a header row of tab cells, title, and actions over a code body. */
export function CodeCard({ tabs, title, actions, children, xstyle }: CodeCardProps) {
  return (
    <div {...stylex.props(styles.root, xstyle)}>
      <CodeCardHeader tabs={tabs} title={title} actions={actions} />
      <div {...stylex.props(styles.body)}>{children}</div>
    </div>
  );
}
