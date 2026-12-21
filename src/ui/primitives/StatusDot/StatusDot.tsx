import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/primitives/StatusDot/StatusDot.styles";

/** A small sage dot beside a label, marking something as up. Hidden from screen readers: the label says it. */
export function StatusDot({ xstyle }: { xstyle?: stylex.StyleXStyles }) {
  return <span aria-hidden {...stylex.props(styles.root, xstyle)} />;
}
