import { type Camera, Plane, Quaternion, Raycaster, Vector2, Vector3 } from "three";

import type { PiecePicker } from "@/ui/graphics/SolidStage/pointer/piecePicker";
import type { DragTurn, PiecePull, PullPoints } from "@/ui/graphics/SolidStage/stageTypes";

const VERTICAL = new Vector3(0, 1, 0);
const FLOOR = new Plane(VERTICAL, 0);

/**
 * Lets the mouse turn one piece at a time. Pressing on a piece grabs it;
 * dragging turns it about the camera's own axes (one full turn per canvas
 * height of drag), or, for an upright piece, spins it about the vertical by
 * the drag across. It stays where it is let go. A piece with a pull is not
 * turned: the drag is handed to it, to move by its own rules. The rest of the
 * scene and the camera never move. The cursor shows what can be grabbed.
 */
export class PieceDrag {
  /** Each piece's turn from being dragged, to put on top of its own pose. */
  readonly turns: ReadonlyArray<Quaternion>;
  private heldPiece: number | undefined;
  private last = { x: 0, y: 0 };
  /** Where the press landed on the floor, for a pull. */
  private pressedAt: PullPoints["from"] | undefined;
  /** Scratch, reused on every move so dragging allocates nothing. */
  private readonly spin = new Quaternion();
  private readonly up = new Vector3();
  private readonly right = new Vector3();
  private readonly ray = new Raycaster();
  private readonly pointer = new Vector2();
  private readonly hit = new Vector3();

  /**
   * @param canvas The stage's canvas, which takes the pointer events.
   * @param camera The stage's camera, whose axes a drag turns about.
   * @param pickPiece Finds the piece under the pointer.
   * @param turnsBy How a drag turns each piece, by index.
   * @param pulls Each piece's own drag handler, by index, for a piece that moves by its own rules.
   * @param onChange Called as a piece is grabbed, turned and let go.
   */
  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly camera: Camera,
    private readonly pickPiece: PiecePicker,
    private readonly turnsBy: ReadonlyArray<DragTurn>,
    private readonly pulls: ReadonlyArray<PiecePull | undefined>,
    private readonly onChange: () => void,
  ) {
    this.turns = turnsBy.map(() => new Quaternion());
    canvas.addEventListener("pointerdown", this.press);
    canvas.addEventListener("pointermove", this.move);
    canvas.addEventListener("pointerup", this.release);
    canvas.addEventListener("pointercancel", this.release);
    canvas.addEventListener("pointerleave", this.leave);
  }

  /** The piece being dragged, if any. */
  held(): number | undefined {
    return this.heldPiece;
  }

  /** Stops listening to the canvas and clears the cursor it set. */
  dispose() {
    this.canvas.removeEventListener("pointerdown", this.press);
    this.canvas.removeEventListener("pointermove", this.move);
    this.canvas.removeEventListener("pointerup", this.release);
    this.canvas.removeEventListener("pointercancel", this.release);
    this.canvas.removeEventListener("pointerleave", this.leave);
    this.canvas.style.cursor = "";
  }

  private readonly press = (event: PointerEvent) => {
    if (event.button !== 0) return;
    this.heldPiece = this.draggableAt(event);
    if (this.heldPiece === undefined) return;
    event.preventDefault();
    this.canvas.setPointerCapture(event.pointerId);
    this.last = { x: event.clientX, y: event.clientY };
    this.pressedAt = this.floorPoint(event);
    this.showCursor(event);
    this.onChange();
  };

  private readonly move = (event: PointerEvent) => {
    const held = this.heldPiece;
    if (held === undefined) return this.showCursor(event);
    const pull = this.pulls[held];
    if (pull) this.handOver(pull, event);
    else this.turn(held, event);
    this.last = { x: event.clientX, y: event.clientY };
    this.onChange();
  };

  private readonly release = (event: PointerEvent) => {
    if (this.heldPiece === undefined) return;
    this.heldPiece = undefined;
    if (this.canvas.hasPointerCapture(event.pointerId)) this.canvas.releasePointerCapture(event.pointerId);
    this.showCursor(event);
    this.onChange();
  };

  private readonly leave = () => {
    if (this.heldPiece === undefined) this.canvas.style.cursor = "";
  };

  /** Hands the drag to a piece that moves by its own rules: how far across and down, as shares of the canvas's height, and where it is on the floor. */
  private handOver(pull: PiecePull, event: PointerEvent) {
    const height = this.canvas.clientHeight;
    const at = this.floorPoint(event);
    pull((event.clientX - this.last.x) / height, (event.clientY - this.last.y) / height, at && this.pressedAt && { at, from: this.pressedAt });
  }

  /** Turns piece `held` by the drag since the last move: about the vertical if it stays upright, else about the camera's own axes. */
  private turn(held: number, event: PointerEvent) {
    const perPixel = (2 * Math.PI) / this.canvas.clientHeight;
    const [across, down] = [(event.clientX - this.last.x) * perPixel, (event.clientY - this.last.y) * perPixel];
    if (this.turnsBy[held] === "upright") {
      this.turns[held].premultiply(this.spin.setFromAxisAngle(VERTICAL, across));
      return;
    }
    this.up.set(0, 1, 0).applyQuaternion(this.camera.quaternion);
    this.right.set(1, 0, 0).applyQuaternion(this.camera.quaternion);
    this.turns[held].premultiply(this.spin.setFromAxisAngle(this.up, across));
    this.turns[held].premultiply(this.spin.setFromAxisAngle(this.right, down));
  }

  /** The piece under the pointer, if a drag can move it. */
  private draggableAt(event: PointerEvent): number | undefined {
    const index = this.pickPiece(event);
    return index !== undefined && (this.turnsBy[index] !== "none" || this.pulls[index]) ? index : undefined;
  }

  private showCursor(event: PointerEvent) {
    this.canvas.style.cursor = this.heldPiece !== undefined ? "grabbing" : this.draggableAt(event) !== undefined ? "grab" : "";
  }

  /** Where the pointer falls on the floor, if it is below the horizon. */
  private floorPoint(event: PointerEvent): PullPoints["at"] | undefined {
    const box = this.canvas.getBoundingClientRect();
    this.pointer.set(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2);
    this.ray.setFromCamera(this.pointer, this.camera);
    return this.ray.ray.intersectPlane(FLOOR, this.hit) ? [this.hit.x, this.hit.z] : undefined;
  }
}
