/** Ball ends: top, bottom, left, right. The cross-arm tilts a touch, like a tossed jack. */
const balls: ReadonlyArray<readonly [x: number, y: number]> = [
  [16, 4.4],
  [16, 27.6],
  [4.6, 17.2],
  [27.4, 15.4],
];
const ballRadius = 2.8;

/** Each arm as a tapered outline from the hub out to its ball's neck. */
const arms: ReadonlyArray<string> = [
  "M14.9 13.4 L17.1 13.4 L16.6 6.6 L15.4 6.6 Z",
  "M14.9 19.2 L17.1 19.2 L16.6 25.4 L15.4 25.4 Z",
  "M12.2 15.4 L12.2 18.2 L6.8 17.8 L6.8 16.6 Z",
  "M19.8 14.4 L19.8 17.2 L25.2 16 L25.2 14.8 Z",
];

/** The hub: the two points seen end-on, as a wide lump over a tall one. */
const hub = [
  { cx: 16, cy: 16.3, rx: 5.5, ry: 2.7, tilt: -6 },
  { cx: 16, cy: 16.2, rx: 2.7, ry: 3.5, tilt: 0 },
] as const;

/**
 * The flat JAC mark's parts, in its 32 x 32 box: a jack seen from above. Four
 * arms end in balls; the two points face the viewer, so they read as a lumpy
 * hub. The favicon (app/icon.svg) is a static copy of this; change both together.
 */
export const jackGeometry = { balls, ballRadius, arms, hub };
