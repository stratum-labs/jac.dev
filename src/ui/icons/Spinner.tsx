import * as stylex from "@stylexjs/stylex";
import { LoaderCircle } from "lucide-react";

const spin = stylex.keyframes({ to: { transform: "rotate(360deg)" } });

/** A spinning loader icon in the current text colour. */
export function Spinner({ size = 12 }: { size?: number }) {
  return <LoaderCircle size={size} aria-hidden {...stylex.props(styles.root)} />;
}

const styles = stylex.create({
  root: {
    flexShrink: 0,
    animationName: spin,
    animationDuration: "0.9s",
    animationTimingFunction: "linear",
    animationIterationCount: "infinite",
  },
});
