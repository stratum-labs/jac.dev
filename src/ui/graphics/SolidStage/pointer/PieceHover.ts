import type { PiecePicker } from "@/ui/graphics/SolidStage/pointer/piecePicker";

/**
 * Follows which piece is under the mouse. With touch or a pen, which has no
 * hover, a tap on a piece picks it and a second tap, or a tap on nothing,
 * lets it go; a swipe that scrolls the page picks nothing.
 */
export class PieceHover {
  private current: number | undefined;

  /**
   * @param canvas The stage's canvas.
   * @param pick Finds the piece under the pointer.
   * @param onChange Called whenever the piece under the pointer changes; read it with `hovered`.
   */
  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly pick: PiecePicker,
    private readonly onChange: () => void,
  ) {
    canvas.addEventListener("pointermove", this.move);
    canvas.addEventListener("pointerleave", this.leave);
    canvas.addEventListener("pointerup", this.tap);
  }

  /** The piece the pointer is over, or a tap picked, if any. */
  hovered(): number | undefined {
    return this.current;
  }

  /** Stops listening to the canvas. */
  dispose() {
    this.canvas.removeEventListener("pointermove", this.move);
    this.canvas.removeEventListener("pointerleave", this.leave);
    this.canvas.removeEventListener("pointerup", this.tap);
  }

  private set(piece: number | undefined) {
    if (piece === this.current) return;
    this.current = piece;
    this.onChange();
  }

  private readonly move = (event: PointerEvent) => {
    if (event.pointerType === "mouse") this.set(this.pick(event));
  };

  private readonly leave = (event: PointerEvent) => {
    if (event.pointerType === "mouse") this.set(undefined);
  };

  /** A scroll cancels the pointer instead of lifting it, so only a tap gets here. */
  private readonly tap = (event: PointerEvent) => {
    if (event.pointerType === "mouse") return;
    const piece = this.pick(event);
    this.set(piece === this.current ? undefined : piece);
  };
}
