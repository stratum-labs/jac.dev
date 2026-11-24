import type { SurfaceMesh } from "@/ui/graphics/sdf/mesh-sdf";

/** A point or a set of angles (radians) in the stage's space. */
export type Vec3 = readonly [x: number, y: number, z: number];

/** An orientation as a unit quaternion. */
export type Quat = readonly [x: number, y: number, z: number, w: number];

/**
 * Where a piece is at one moment. Anything left out stays at rest: origin,
 * unturned, full size. `quaternion`, when given, turns it in place of `rotation`.
 */
export type Pose = { position?: Vec3; rotation?: Vec3; quaternion?: Quat; scale?: Vec3 };

/**
 * A soft shadow on the floor under a piece, where it touches or nearly
 * touches: centred at `position` (on the floor), `radius` across, and from 0
 * (none) to 1 (black at its centre).
 */
export type ContactShadow = { position: Vec3; radius: number; opacity: number };

/**
 * An unseen level floor at `height` that catches the key light's shadows
 * within `reach` of the point the camera looks at, from 0 (none) to `shadow`
 * (1 is black) where the light is fully blocked.
 */
export type StageFloor = {
  height: number;
  reach: number;
  shadow: number;
  /**
   * On a dark page the floor is a lit pool fading into the page, by default;
   * `unseen` keeps it unseen there too, as on a light page, so the page itself
   * is the floor and nothing marks where it ends.
   */
  dark?: "pool" | "unseen";
};

/**
 * How a drag turns a piece: `free` turns it any way; `upright` only spins it
 * about the vertical, so a piece resting on the floor stays standing on it;
 * `none` leaves it alone, for a piece whose motion is a simulation's to keep.
 */
export type DragTurn = "free" | "upright" | "none";

/**
 * A second shape a piece's surface can move toward, as a skin does: each
 * point of the meshed surface goes to `shape(point)` (both in the piece's own
 * space), `amount(time)` of the way, from 0 (as meshed) to 1.
 */
export type Morph = { shape: (point: Vec3) => Vec3; amount: (time: number) => number };

/**
 * How far a stage's canvas reaches past its frame on each side, as shares of
 * the frame's width (left, right) or height (top, bottom). The camera still
 * frames the frame; the canvas shows more of the scene round it and fades to
 * nothing at its own edges.
 */
export type StageBleed = { left: number; right: number; top: number; bottom: number };

/** The camera: its vertical field of view in degrees, where it sits, and the point it looks at. */
export type StageView = { fov: number; position: Vec3; target: Vec3 };

/** Which of the stage's two materials a piece is made of. */
export type PieceTone = "body" | "accent";

/** How a material takes the light: lacquered gloss, mirror-bright metal, aged cast iron, chipped paint, studio plastics, moulded rubber, anodised aluminium, or a display's cover glass. */
export type Finish = "gloss" | "chrome" | "cast-iron" | "cast-iron-lit" | "chipped-paint" | "black-plastic-sage" | "smoked-plastic" | "sage-rubber" | "anodized" | "anodized-polished" | "display-glass";

/** The body material's finish on a light page and on a dark one. */
export type SchemeFinish = { light: Finish; dark: Finish };

/** A point on screen as a share of the stage's frame: across from its left edge, down from its top. */
export type FramePoint = { x: number; y: number };

/** One of a piece's anchors on screen, and how far it points at the camera from the piece's centre: 1 straight at it, -1 straight away. */
export type TrackedAnchor = FramePoint & { facing: number };

/** Where a piece and its anchors are on screen. */
export type TrackedPiece = { centre: FramePoint; anchors: ReadonlyArray<TrackedAnchor> };

/**
 * Where every piece is on screen, which one the pointer is over (or a tap
 * picked) and which one a mouse is turning; -1 for none. Reported whenever
 * any of it may have changed, so annotations can follow the pieces.
 */
export type StageTrack = { hovered: number; held: number; pieces: ReadonlyArray<TrackedPiece> };

/** A pulse of light on the floor under a piece, one per `id`: say, each time an agent calls a tool. */
export type StagePulse = { piece: number; id: number };

/** sRGB channels, 0 to 1. */
export type SrgbColor = readonly [r: number, g: number, b: number];

/**
 * A picture printed on a piece, as a label, a decal or a screen: `image`
 * (clear where nothing is printed) laid flat facing the piece's own +y at
 * `height`, reaching `half` each way from the middle (or `[x, z]` for a
 * picture that is not square). A print that `shines` shows its own light, as
 * a screen does, whatever light falls on it.
 */
export type PiecePrint = {
  image: HTMLCanvasElement;
  half: number | readonly [x: number, z: number];
  height: number;
  /** How far its middle sits from the piece's, across and along (its own x and z), if not centred. */
  offset?: readonly [x: number, z: number];
  shines?: boolean;
};

/** Where a drag is on the level floor (y = 0) under the pointer: now, and where it was pressed. Missing if the pointer is above the horizon. */
export type PullPoints = { at: readonly [x: number, z: number]; from: readonly [x: number, z: number] };

/**
 * Called as a mouse drags a piece that moves by its own rules, such as a
 * lid: how far across and down, as shares of the canvas's height, and where
 * the pointer is on the floor, for a piece slid across it.
 */
export type PiecePull = (across: number, down: number, floor?: PullPoints) => void;

/** One meshed solid on the stage, where it is at any moment, its own finish and its contact shadow, if it has them. */
export type ScenePiece = {
  surface: SurfaceMesh;
  tone: PieceTone;
  pose: (time: number) => Pose;
  finish?: SchemeFinish;
  shadow?: (time: number) => ContactShadow;
  drag: DragTurn;
  morph?: Morph;
  castsShadow?: (time: number) => boolean;
  anchors?: ReadonlyArray<Vec3>;
  print?: PiecePrint;
  color?: SrgbColor;
  pull?: PiecePull;
  pickable?: boolean;
};
