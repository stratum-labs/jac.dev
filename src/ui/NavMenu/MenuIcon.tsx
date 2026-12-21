import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/NavMenu/MenuIcon.styles";

/** A menu's mark: two lines while it's shut, turning to a cross while it's open. */
export function MenuIcon({ open }: { open: boolean }) {
  return (
    <span aria-hidden {...stylex.props(styles.icon)}>
      <span {...stylex.props(styles.line, open ? styles.topCrossed : styles.top)} />
      <span {...stylex.props(styles.line, open ? styles.bottomCrossed : styles.bottom)} />
    </span>
  );
}
