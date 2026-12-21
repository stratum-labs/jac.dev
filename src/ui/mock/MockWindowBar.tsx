import * as stylex from "@stylexjs/stylex";

import { MockTrafficLights } from "@/ui/mock/MockTrafficLights";
import { styles } from "@/ui/mock/MockWindowBar.styles";

/** A window's title bar: its traffic lights, and its address (a URL or a file name) in a pill. */
export function MockWindowBar({ address, tone = "canvas" }: { address: string; tone?: keyof typeof styles.tone }) {
  return (
    <div aria-hidden {...stylex.props(styles.base.root, styles.tone[tone])}>
      <MockTrafficLights tone={tone} />
      <span {...stylex.props(styles.base.address, styles.address[tone])}>{address}</span>
    </div>
  );
}
