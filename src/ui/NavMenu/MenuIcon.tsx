import * as stylex from "@stylexjs/stylex";

import { duration, easing } from "@/ui/tokens/motion.stylex";
import { radius } from "@/ui/tokens/radius.stylex";

/** A menu's mark: two lines while it's shut, turning to a cross while it's open. */
export function MenuIcon({ open }: { open: boolean }) {
  return (
    <span aria-hidden {...stylex.props(styles.icon)}>
      <span {...stylex.props(styles.line, open ? styles.topCrossed : styles.top)} />
      <span {...stylex.props(styles.line, open ? styles.bottomCrossed : styles.bottom)} />
    </span>
  );
}

const styles = stylex.create({
  icon: { position: "relative", display: "block", width: 18, height: 18 },
  // Each line is centred on the box, then moved to its place: 3.5px up and down while shut, turned across each other while open.
  line: {
    position: "absolute",
    insetInline: 0,
    top: "50%",
    height: 1.5,
    marginTop: -0.75,
    borderRadius: radius.pill,
    backgroundColor: "currentColor",
    transitionProperty: "transform",
    transitionDuration: duration.base,
    transitionTimingFunction: easing.standard,
  },
  top: { transform: "translateY(-3.5px)" },
  bottom: { transform: "translateY(3.5px)" },
  topCrossed: { transform: "rotate(45deg)" },
  bottomCrossed: { transform: "rotate(-45deg)" },
});
