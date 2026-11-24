import { type Camera, type Object3D, Raycaster, Vector2 } from "three";

/** Which piece is under a pointer event on the canvas, nearest the camera first, if any. */
export type PiecePicker = (event: PointerEvent) => number | undefined;

/**
 * Finds the piece under the pointer by casting a ray from the camera through it.
 *
 * @param canvas The canvas the events land on.
 * @param camera The camera the stage draws through.
 * @param pieces The pieces' meshes; the picker returns an index into this list.
 */
export function createPiecePicker(canvas: HTMLCanvasElement, camera: Camera, pieces: ReadonlyArray<Object3D>): PiecePicker {
  const raycaster = new Raycaster();
  const pointer = new Vector2();
  return (event) => {
    const box = canvas.getBoundingClientRect();
    pointer.set(((event.clientX - box.left) / box.width) * 2 - 1, -((event.clientY - box.top) / box.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects([...pieces], false)[0];
    return hit ? pieces.indexOf(hit.object) : undefined;
  };
}
