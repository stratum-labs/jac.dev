import type { PiecePicker } from "@/ui/graphics/solid-stage/pointer/piece-picker";

/** A press that moves further than this, in pixels, is a drag or a scroll, not a click. */
const SLOP = 6;

/**
 * Reports a click (or tap) on a piece that can be picked: pressed and let go
 * on the same piece without moving off it. The cursor shows which pieces
 * can be. Returns a function that detaches it.
 *
 * @param canvas The stage's canvas.
 * @param pick Finds the piece under the pointer.
 * @param pickable Whether the piece at an index can be clicked.
 * @param onPick Called with the index of the piece clicked.
 */
export function attachPieceClick(canvas: HTMLCanvasElement, pick: PiecePicker, pickable: (index: number) => boolean, onPick: (index: number) => void) {
  let pressed = -1;
  let x = 0;
  let y = 0;
  const onDown = (event: PointerEvent) => {
    const index = pick(event);
    pressed = pickable(index) ? index : -1;
    x = event.clientX;
    y = event.clientY;
  };
  const onUp = (event: PointerEvent) => {
    const index = pressed;
    pressed = -1;
    if (index < 0 || Math.hypot(event.clientX - x, event.clientY - y) > SLOP || pick(event) !== index) return;
    onPick(index);
  };
  // Runs after a drag's own cursor, so a piece that can only be picked still shows it can.
  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || event.buttons) return;
    if (pickable(pick(event))) canvas.style.cursor = "pointer";
    else if (canvas.style.cursor === "pointer") canvas.style.cursor = "";
  };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointermove", onMove);
  return () => {
    canvas.removeEventListener("pointerdown", onDown);
    canvas.removeEventListener("pointerup", onUp);
    canvas.removeEventListener("pointermove", onMove);
  };
}
