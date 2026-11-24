import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";

/** A small sage dot beside a label, marking something as up. Hidden from screen readers: the label says it. */
export function StatusDot({ xstyle }: { xstyle?: stylex.StyleXStyles }) {
  return <span aria-hidden {...stylex.props(styles.root, xstyle)} />;
}

const styles = stylex.create({
  root: { flexShrink: 0, width: 6, height: 6, borderRadius: radius.pill, backgroundColor: color.accent },
});
