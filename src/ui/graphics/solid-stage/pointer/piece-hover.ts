import type { PiecePicker } from "@/ui/graphics/solid-stage/pointer/piece-picker";

/** Which piece the pointer is over, if any (-1 for none). */
export type PieceHover = { hovered: () => number; dispose: () => void };

/**
 * Follows which piece is under the mouse. With touch or a pen, which has no
 * hover, a tap on a piece picks it and a second tap, or a tap on nothing,
 * lets it go; a swipe that scrolls the page picks nothing.
 *
 * @param canvas The stage's canvas.
 * @param pick Finds the piece under the pointer.
 * @param onChange Called whenever the piece under the pointer changes; read it with `hovered`.
 */
export function attachPieceHover(canvas: HTMLCanvasElement, pick: PiecePicker, onChange: () => void): PieceHover {
  let hovered = -1;
  const set = (index: number) => {
    if (index === hovered) return;
    hovered = index;
    onChange();
  };
  const onMove = (event: PointerEvent) => {
    if (event.pointerType === "mouse") set(pick(event));
  };
  const onLeave = (event: PointerEvent) => {
    if (event.pointerType === "mouse") set(-1);
  };
  // A scroll cancels the pointer instead of lifting it, so only a tap gets here.
  const onUp = (event: PointerEvent) => {
    if (event.pointerType === "mouse") return;
    const index = pick(event);
    set(index === hovered ? -1 : index);
  };

  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerleave", onLeave);
  canvas.addEventListener("pointerup", onUp);
  return {
    hovered: () => hovered,
    dispose: () => {
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerup", onUp);
    },
  };
}
