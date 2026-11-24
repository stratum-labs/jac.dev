import type { Camera, Mesh, Quaternion } from "three";

import { PieceClick } from "@/ui/graphics/SolidStage/pointer/PieceClick";
import { PieceDrag } from "@/ui/graphics/SolidStage/pointer/PieceDrag";
import { PieceHover } from "@/ui/graphics/SolidStage/pointer/PieceHover";
import { createPiecePicker } from "@/ui/graphics/SolidStage/pointer/piecePicker";
import type { ScenePiece, StageBleed, StageTrack } from "@/ui/graphics/SolidStage/stageTypes";
import { trackPieces } from "@/ui/graphics/SolidStage/tracking/trackPieces";

/** What a stage's pointer may do, and who hears about it. */
export type StagePointerOptions = {
  /** Lets a mouse grab and turn each piece. */
  draggable: boolean;
  /** Called whenever a drag turns a piece. */
  onDrag: () => void;
  /** Called with where everything is on screen whenever it may have changed. */
  onTrack?: (track: StageTrack) => void;
  /** Called with a pickable piece when it is clicked or tapped. */
  onPick?: (piece: number) => void;
  bleed?: StageBleed;
};

/**
 * Everything the pointer does on a stage: a mouse drag turns a piece, hovering
 * (or tapping) picks one, clicking reports a pickable one, and every change is
 * reported with where each piece is on screen, for annotations to follow.
 */
export class StagePointer {
  private readonly drag: PieceDrag | undefined;
  private readonly hover: PieceHover | undefined;
  private readonly click: PieceClick | undefined;
  private readonly tell: (() => void) | undefined;

  /**
   * @param canvas The stage's canvas, which takes the pointer events.
   * @param camera The stage's camera.
   * @param meshes The pieces' meshes, in the order every index refers to.
   * @param pieces The pieces those meshes draw.
   */
  constructor(canvas: HTMLCanvasElement, camera: Camera, meshes: ReadonlyArray<Mesh>, pieces: ReadonlyArray<ScenePiece>, { draggable, onDrag, onTrack, onPick, bleed }: StagePointerOptions) {
    const pick = createPiecePicker(canvas, camera, meshes);
    const anchors = pieces.map((piece) => piece.anchors);
    this.tell = onTrack && (() => onTrack({ hovered: this.hover?.hovered(), held: this.drag?.held(), pieces: trackPieces(camera, meshes, anchors, bleed) }));
    const turnsBy = pieces.map((piece) => piece.drag);
    const pulls = pieces.map((piece) => piece.pull);
    const dragged = () => {
      onDrag();
      this.report();
    };
    this.drag = draggable ? new PieceDrag(canvas, camera, pick, turnsBy, pulls, dragged) : undefined;
    this.hover = this.tell ? new PieceHover(canvas, pick, this.tell) : undefined;
    this.click = onPick ? new PieceClick(canvas, pick, (index) => Boolean(pieces[index]?.pickable), onPick) : undefined;
  }

  /** The turn a drag has put on piece `i`, on top of its pose, if dragging is on. */
  turnOf(i: number): Quaternion | undefined {
    return this.drag?.turns[i];
  }

  /** Tells `onTrack` where everything is now, if anyone is listening. */
  report() {
    this.tell?.();
  }

  /** Stops the drag, hover and click from listening to the canvas. */
  dispose() {
    this.drag?.dispose();
    this.hover?.dispose();
    this.click?.dispose();
  }
}
