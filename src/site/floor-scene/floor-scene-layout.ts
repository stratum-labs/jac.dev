import type { StageBleed, StageView } from "@/ui/graphics/solid-stage/stage-types";

/**
 * Where everything in the floor scene lies at rest, and the camera and
 * gravity it is seen and played under: shared by the scene and the script
 * that bakes its jacks' drop, so the drop lands exactly where the scene
 * draws them. Lengths are in units of one jack arm; time in seconds.
 */
export const floorSceneLayout = {
  floor: -0.9,
  /** Every jack is the same toy, so the same size. */
  jackSize: 0.85,
  /** Each jack at rest: centred over (x, z), turned `yaw` radians; up front, back left, back right. */
  jacks: [
    { x: -0.3, z: 0.6, yaw: 0.75 },
    { x: -1.4, z: -1.0, yaw: 1.9 },
    { x: 0.9, z: -1.4, yaw: -0.6 },
  ],
  /** The ball at rest: in front of the jacks, to the right; about as big across as a jack, like the ball in a set. */
  ball: { x: 1.25, z: 1.1, radius: 0.36 },
  /** Faster than before but still slow for a toy: true to the toys' scale, it would all be over too quickly to watch. */
  gravity: 52,
  // Low and from a little to the left, through a long lens (about 115 mm on
  // full frame) from far back, as toys are photographed: a bounce reads
  // side-on, each jack shows standing on its points, and near and far pieces
  // keep nearly their true sizes. Framed so each jack stays whole however far
  // it is spun, with as much room left as right.
  view: { fov: 12, position: [-3.03, 6.03, 17.35], target: [0.07, -0.55, -0.4] } satisfies StageView,
  aspect: 1.3,
  // When things fall or roll in, the canvas reaches past the frame so they
  // fade in rather than appear at a border: well into the copy on the left,
  // a little above and below. On the right the frame meets the page's edge.
  bleed: { left: 0.6, right: 0, top: 0.15, bottom: 0.15 } satisfies StageBleed,
} as const;
