import * as stylex from "@stylexjs/stylex";

import { jackGeometry } from "@/site/mark/jack-geometry";
import { color } from "@/ui/tokens/color.stylex";

type JackMarkProps = {
  /** Rendered height in px; the mark is square. */
  height?: number;
  xstyle?: stylex.StyleXStyles;
};

/** The JAC mark: a jack seen from above, in ink. */
export function JackMark({ height = 20, xstyle }: JackMarkProps) {
  return (
    <svg viewBox="0 0 32 32" width={height} height={height} aria-hidden {...stylex.props(styles.root, xstyle)}>
      {jackGeometry.arms.map((arm) => (
        <path key={arm} d={arm} strokeLinejoin="round" strokeWidth={0.8} {...stylex.props(styles.shape)} />
      ))}
      {jackGeometry.hub.map((lump) => (
        <ellipse
          key={`${lump.rx}-${lump.ry}`}
          cx={lump.cx}
          cy={lump.cy}
          rx={lump.rx}
          ry={lump.ry}
          transform={`rotate(${lump.tilt} ${lump.cx} ${lump.cy})`}
          {...stylex.props(styles.fill)}
        />
      ))}
      {jackGeometry.balls.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={jackGeometry.ballRadius} {...stylex.props(styles.fill)} />
      ))}
    </svg>
  );
}

const styles = stylex.create({
  root: { display: "block", flexShrink: 0 },
  fill: { fill: color.ink },
  shape: { fill: color.ink, stroke: color.ink },
});
