/**
 * Every setting of the floor drop's bake. Lengths are in jack arms, as in
 * floorSceneLayout; times in seconds. Changing any of them changes the bake:
 * rerun `bun run bake:drop`.
 */
export const bakeConfig = {
  /** Frames a second in the baked tracks. */
  rate: 60,
  /** Solver steps per frame. */
  substeps: 8,
  /** A fall still moving this long after it is let go is not used. */
  settleBy: 3,
  /** When each jack is let go, in the order of floorSceneLayout.jacks (front, back left, back right): the two behind first. */
  releases: [1.1, 0.5, 0.8],
  /** The order jacks are given their falls in: the order they are let go, so each later one can keep clear of those already falling. */
  order: [1, 2, 0],
  /** Seeds tried per jack before the bake gives up. */
  seeds: 4000,
  /** How a fall starts: this high above the floor plus up to `spread` more, drifting up to half `sideways` each way, falling at least `downward`, spinning up to half `spin` about each axis. */
  start: { height: 4.9, spread: 0.6, sideways: 0.8, downward: 0.5, spin: 8 },
  /** How the jack's plastic bounces, grips and rolls. */
  surface: { restitution: 0.3, friction: 0.55, rollingDrag: 3 },
  /** Slower than this, for this long, the solver puts the jack to sleep: it has come to rest. */
  sleep: { speed: 0.04, spin: 0.12, after: 0.3 },
  /** How near the floor a sphere's underside counts as touching it: when the jack first lands, and for the ends it rests on. */
  contact: { landing: 0.002, resting: 0.004 },
  /** How far a jack may tumble on from where it first lands: further looks thrown, not dropped. */
  maxTravel: 1.3,
  /** How far from a turn about the vertical alone a fall's rest may be from the scene's. */
  levelTolerance: 0.01,
  /** Room kept between a falling jack and anything else. */
  clearance: 0.03,
  /** Room kept above the top of the canvas, so a jack starts wholly out of sight. */
  hiddenAbove: 0.1,
} as const;
