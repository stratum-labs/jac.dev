import type { ReactNode, Ref } from "react";
import * as stylex from "@stylexjs/stylex";

import { sharePercent } from "@/ui/annotate/sharePercent";

type PinnedProps = {
  /** Where, as shares of the box it is laid over: across from the left, down from the top. */
  x: number;
  y: number;
  /** Which part of `children` sits on the point. */
  align?: keyof typeof alignStyles;
  children: ReactNode;
  /** The placed box, for measuring what was placed. */
  ref?: Ref<HTMLDivElement>;
  xstyle?: stylex.StyleXStyles;
};

/** Places `children` at a point in the positioned box it is laid over, by shares of it. */
export function Pinned({ x, y, align = "center", children, ref, xstyle }: PinnedProps) {
  return <div ref={ref} {...stylex.props(styles.root, styles.at(sharePercent(x), sharePercent(y)), alignStyles[align], xstyle)}>{children}</div>;
}

const styles = stylex.create({
  root: { position: "absolute", width: "max-content" },
  at: (left: string, top: string) => ({ left, top }),
});

const alignStyles = stylex.create({
  center: { transform: "translate(-50%, -50%)" },
  top: { transform: "translateX(-50%)" },
  bottom: { transform: "translate(-50%, -100%)" },
  "top-left": { transform: "none" },
  "top-right": { transform: "translateX(-100%)" },
  "bottom-left": { transform: "translateY(-100%)" },
  "bottom-right": { transform: "translate(-100%, -100%)" },
  left: { transform: "translateY(-50%)" },
  right: { transform: "translate(-100%, -50%)" },
});
