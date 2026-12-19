import type { DistanceField } from "@/ui/graphics/sdf/distanceField";
import type { StagePiece } from "@/ui/graphics/SolidStage/SolidStage";
import type { SrgbColor, StageBleed, StageFloor, StageView } from "@/ui/graphics/SolidStage/stageTypes";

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
  /** What to label while the pointer is over `model`'s piece (or over none), if anything. */
  tag: (model: number | undefined) => SceneTag | undefined;
  /**
   * For a scene that keeps what was chosen labelled: a second label that
   * stays up while `tag` follows the pointer. Read as the stage reports, so it
   * returns the same label until another is chosen.
   */
  pinned?: () => SceneTag | undefined;
  /** For a scene chosen from by clicking rather than pointing: told which model was clicked (or tapped). */
  select?: (model: number) => void;
};

