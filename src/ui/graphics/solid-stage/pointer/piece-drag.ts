import { type Camera, Plane, Quaternion, Raycaster, Vector2, Vector3 } from "three";

import type { PiecePicker } from "@/ui/graphics/solid-stage/pointer/piece-picker";
import type { DragTurn, PiecePull, PullPoints } from "@/ui/graphics/solid-stage/stage-types";

/** Each piece's turn from being dragged, applied on top of its own pose, and which piece is held (-1 for none). */
export type PieceDrag = { turns: ReadonlyArray<Quaternion>; held: () => number; dispose: () => void };

const VERTICAL = new Vector3(0, 1, 0);
const FLOOR = new Plane(VERTICAL, 0);

/**
 * Lets the mouse turn one piece at a time. Pressing on a piece grabs it;
 * dragging turns it about the camera's own axes (one full turn per canvas
 * height of drag), or, for an upright piece, spins it about the vertical by
 * the drag across. It stays where it is let go. A piece with a pull is not
 * turned: the drag is handed to it, to move by its own rules. The rest of the scene and
 * the camera never move. The cursor shows what can be grabbed. `onChange` is
 * called as a piece is grabbed, turned and let go.
 *
 * @param canvas The stage's canvas, which takes the pointer events.
 * @param camera The stage's camera, whose axes a drag turns about.
 * @param pickPiece Finds the piece under the pointer.
 * @param turnsBy How a drag turns each piece, by index.
 * @param pulls Each piece's own drag handler, by index, for a piece that moves by its own rules.
 * @param onChange Called as a piece is grabbed, turned and let go.
 */
export function attachPieceDrag(
  canvas: HTMLCanvasElement,
  camera: Camera,
  pickPiece: PiecePicker,
  turnsBy: ReadonlyArray<DragTurn>,
  pulls: ReadonlyArray<PiecePull | undefined>,
  onChange: () => void,
): PieceDrag {
  const turns = turnsBy.map(() => new Quaternion());
  const up = new Vector3();
  const right = new Vector3();
  const spin = new Quaternion();
  let held = -1;
  let lastX = 0;
  let lastY = 0;
  const ray = new Raycaster();
  const pointer = new Vector2();
  const hit = new Vector3();
  let pressedAt: PullPoints["from"] | undefined;
  // Where the pointer falls on the floor, if it is below the horizon.
  const onFloor = (event: PointerEvent): PullPoints["at"] | undefined => {
    const box = canvas.getBoundingClientRect();
    pointer.set(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2);
    ray.setFromCamera(pointer, camera);
    return ray.ray.intersectPlane(FLOOR, hit) ? [hit.x, hit.z] : undefined;
  };

  const pick = (event: PointerEvent) => {
    const index = pickPiece(event);
    return index >= 0 && (turnsBy[index] !== "none" || pulls[index]) ? index : -1;
  };
  const showCursor = (event: PointerEvent) => {
    canvas.style.cursor = held >= 0 ? "grabbing" : pick(event) >= 0 ? "grab" : "";
  };

  const onDown = (event: PointerEvent) => {
    if (event.button !== 0) return;
    held = pick(event);
    if (held < 0) return;
    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);
    lastX = event.clientX;
    lastY = event.clientY;
    pressedAt = onFloor(event);
    showCursor(event);
    onChange();
  };
  const onMove = (event: PointerEvent) => {
    if (held < 0) return showCursor(event);
    const perPixel = (2 * Math.PI) / canvas.clientHeight;
    const pull = pulls[held];
    if (pull) {
      const at = onFloor(event);
      pull((event.clientX - lastX) / canvas.clientHeight, (event.clientY - lastY) / canvas.clientHeight, at && pressedAt && { at, from: pressedAt });
    } else if (turnsBy[held] === "upright") {
      turns[held].premultiply(spin.setFromAxisAngle(VERTICAL, (event.clientX - lastX) * perPixel));
    } else {
      up.set(0, 1, 0).applyQuaternion(camera.quaternion);
      right.set(1, 0, 0).applyQuaternion(camera.quaternion);
      turns[held].premultiply(spin.setFromAxisAngle(up, (event.clientX - lastX) * perPixel));
      turns[held].premultiply(spin.setFromAxisAngle(right, (event.clientY - lastY) * perPixel));
    }
    lastX = event.clientX;
    lastY = event.clientY;
    onChange();
  };
  const onUp = (event: PointerEvent) => {
    if (held < 0) return;
    held = -1;
    if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    showCursor(event);
    onChange();
  };
  const onLeave = () => {
    if (held < 0) canvas.style.cursor = "";
  };

  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);
  canvas.addEventListener("pointerleave", onLeave);

  const dispose = () => {
    canvas.removeEventListener("pointerdown", onDown);
    canvas.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("pointerup", onUp);
    canvas.removeEventListener("pointercancel", onUp);
    canvas.removeEventListener("pointerleave", onLeave);
    canvas.style.cursor = "";
  };

  return { turns, held: () => held, dispose };
}
