import * as stylex from "@stylexjs/stylex";

import type { LaneCount } from "@/ui/SequenceDiagram/SequenceDiagram";

/** Which side of its span something sits at. */
export type LaneSide = "start" | "center" | "end";

/**
 * Where something between two lanes sits on the diagram's grid: across the
 * columns from one lifeline to the other (`place`), centred. Something on one
 * lane sits against its lifeline: inside the edge for the first and last,
 * centred on it for one between.
 * @param from The lane it starts at, an index into the diagram's lanes.
 * @param to The lane it ends at; the same as `from` for one lane.
 */
export function laneSpan(from: number, to: number, count: LaneCount): { place: stylex.StyleXStyles; side: LaneSide } {
  if (from !== to) return { place: columns(Math.min(from, to) + 1, Math.max(from, to) + 1), side: "center" };
  if (from === 0) return { place: columns(1, 2), side: "start" };
  if (from === count - 1) return { place: columns(count - 1, count), side: "end" };
  return { place: columns(from, from + 2), side: "center" };
}

const start = stylex.create({
  1: { gridColumnStart: "1" },
  2: { gridColumnStart: "2" },
  3: { gridColumnStart: "3" },
});

const end = stylex.create({
  2: { gridColumnEnd: "2" },
  3: { gridColumnEnd: "3" },
  4: { gridColumnEnd: "4" },
});

/** The grid lines a span runs between. */
function columns(first: number, last: number): stylex.StyleXStyles {
  return [start[first as keyof typeof start], end[last as keyof typeof end]];
}
