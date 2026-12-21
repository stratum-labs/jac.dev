import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/mock/MockTrafficLights.styles";

/** A window's three traffic-light dots, on the canvas or, in a terminal, on the inverse. */
export function MockTrafficLights({ tone = "canvas" }: { tone?: keyof typeof styles.tone }) {
  return (
    <span aria-hidden {...stylex.props(styles.base.root)}>
      <span {...stylex.props(styles.base.dot, styles.tone[tone])} />
      <span {...stylex.props(styles.base.dot, styles.tone[tone])} />
      <span {...stylex.props(styles.base.dot, styles.tone[tone])} />
    </span>
  );
}
