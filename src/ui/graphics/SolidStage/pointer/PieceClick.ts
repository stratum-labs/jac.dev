import type { PiecePicker } from "@/ui/graphics/SolidStage/pointer/piecePicker";

/** A press that moves further than this, in pixels, is a drag or a scroll, not a click. */
const SLOP = 6;

/**
 * Reports a click (or tap) on a piece that can be picked: pressed and let go
 * on the same piece without moving off it. The cursor shows which pieces can be.
 */
export class PieceClick {
  /** The pickable piece the press landed on, and where. */
  private pressed: { piece: number; x: number; y: number } | undefined;

  /**
   * @param canvas The stage's canvas.
   * @param pick Finds the piece under the pointer.
   * @param pickable Whether the piece at an index can be clicked.
   * @param onPick Called with the index of the piece clicked.
   */
  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly pick: PiecePicker,
    private readonly pickable: (piece: number) => boolean,
    private readonly onPick: (piece: number) => void,
  ) {
    canvas.addEventListener("pointerdown", this.press);
    canvas.addEventListener("pointerup", this.release);
    canvas.addEventListener("pointermove", this.showCursor);
  }

  /** Stops listening to the canvas. */
  dispose() {
    this.canvas.removeEventListener("pointerdown", this.press);
    this.canvas.removeEventListener("pointerup", this.release);
    this.canvas.removeEventListener("pointermove", this.showCursor);
  }

  private pickableAt(event: PointerEvent): number | undefined {
    const piece = this.pick(event);
    return piece !== undefined && this.pickable(piece) ? piece : undefined;
  }

  private readonly press = (event: PointerEvent) => {
    const piece = this.pickableAt(event);
    this.pressed = piece === undefined ? undefined : { piece, x: event.clientX, y: event.clientY };
  };

  private readonly release = (event: PointerEvent) => {
    const pressed = this.pressed;
    this.pressed = undefined;
    if (!pressed || Math.hypot(event.clientX - pressed.x, event.clientY - pressed.y) > SLOP || this.pick(event) !== pressed.piece) return;
    this.onPick(pressed.piece);
  };

  /** Runs after a drag's own cursor, so a piece that can only be picked still shows it can. */
  private readonly showCursor = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || event.buttons) return;
    if (this.pickableAt(event) !== undefined) this.canvas.style.cursor = "pointer";
    else if (this.canvas.style.cursor === "pointer") this.canvas.style.cursor = "";
  };
}
