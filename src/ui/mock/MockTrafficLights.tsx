import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";

/** A window's three traffic-light dots, on the canvas or, in a terminal, on the inverse. */
export function MockTrafficLights({ tone = "canvas" }: { tone?: keyof typeof toneStyles }) {
  return (
    <span aria-hidden {...stylex.props(styles.root)}>
      <span {...stylex.props(styles.dot, toneStyles[tone])} />
      <span {...stylex.props(styles.dot, toneStyles[tone])} />
      <span {...stylex.props(styles.dot, toneStyles[tone])} />
    </span>
  );
}

const styles = stylex.create({
  root: { display: "flex", gap: 6 },
  dot: { width: 8, height: 8, borderRadius: radius.pill },
});

const toneStyles = stylex.create({
  canvas: { backgroundColor: color.lineStrong },
  inverse: { backgroundColor: color.accentDeep },
});
