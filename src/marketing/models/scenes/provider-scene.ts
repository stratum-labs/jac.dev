import type { DistanceField } from "@/ui/graphics/sdf/distance-field";
import type { StagePiece } from "@/ui/graphics/solid-stage/solid-stage";
import type { SrgbColor, StageBleed, StageFloor, StageView } from "@/ui/graphics/solid-stage/stage-types";

/** What a scene is built from, one entry per model in the providers' order: its mark drawn clear and the mark's shape; and the paper colour. */
export type SceneKit = {
  art: ReadonlyArray<HTMLCanvasElement>;
  fields: ReadonlyArray<DistanceField>;
  /** Paper, as a CSS colour for drawing labels and stickers, and as sRGB for moulding them. */
  paper: string;
  paperColor: SrgbColor;
};

/** A label for a piece: the model it names, in the agent's tag, by name and provider. */
export type SceneTag = { piece: number; model: number };

/** A scene about the providers, built once its kit is ready. */
export type ProviderScene = {
  /** A new array rebuilds the stage. */
  pieces: ReadonlyArray<StagePiece>;
  view: StageView;
  aspect: number;
  /** How far the canvas reaches past its frame, for pieces that come in from out of sight. */
  bleed?: StageBleed;
  floor: StageFloor;
  label: string;
  /** Seconds into the scene to hold when motion is reduced. */
  stillAt: number;
  /** Which model a piece is, if it is one. */
  modelOf: (piece: number | undefined) => number | undefined;
  /** Told after every frame which model the pointer is over, if any. */
  hover: (model: number | undefined) => void;
  /** What to label now, if anything. */
  tag: () => SceneTag | undefined;
  /** For a scene that keeps what was chosen labelled: a second label that stays up while `tag` follows the pointer. */
  pinned?: () => SceneTag | undefined;
  /** For a scene chosen from by clicking rather than pointing: told which model was clicked (or tapped). */
  select?: (model: number) => void;
};

