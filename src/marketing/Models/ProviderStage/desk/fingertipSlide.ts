type Point = readonly [x: number, z: number];

/** The angle about the vertical that a turn of the same size takes a direction to. */
const heading = ([x, z]: Point) => Math.atan2(-z, x);

/**
 * One step of a fingertip sliding something flat across a desk: the finger
 * stays on the spot it pressed, moving from `was` to `now`, and the thing's
 * middle trails it at the same distance, as a card does pushed about by one
 * finger. Pressed near the middle, it slides straight; pressed near an edge,
 * it swings round behind the finger as it goes. Where the middle ends up,
 * and how far it turned (radians about the vertical).
 */
export function fingertipSlide(middle: Point, was: Point, now: Point): { middle: Point; turn: number } {
  const before: Point = [middle[0] - was[0], middle[1] - was[1]];
  const reach = Math.hypot(...before);
  if (reach < 1e-4) return { middle: [middle[0] + now[0] - was[0], middle[1] + now[1] - was[1]], turn: 0 };
  const trailing: Point = [middle[0] - now[0], middle[1] - now[1]];
  const length = Math.hypot(...trailing) || 1;
  const after: Point = [(trailing[0] / length) * reach, (trailing[1] / length) * reach];
  let turn = heading(after) - heading(before);
  turn -= 2 * Math.PI * Math.round(turn / (2 * Math.PI));
  return { middle: [now[0] + after[0], now[1] + after[1]], turn };
}
