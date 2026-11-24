import { orbitView } from "@/ui/graphics/solid-stage/camera/orbit-view";
import type { Vec3 } from "@/ui/graphics/solid-stage/stage-types";

/**
 * The hero's camera, so the desk is the same ground the jacks stand on:
 * from a little to the left (degrees), through a long lens from far back, as
 * toys are photographed, so the floor reads level rather than tipped up
 * toward you; a little higher than the hero's 20°, since flat stickers
 * foreshorten where standing jacks don't.
 */
const ELEVATION = 28;
const AZIMUTH = -10;
const FOV = 12;
/** How much of the desk the frame shows across at its target, at zoom 1. */
const SPAN = 15 * 2 * Math.tan((4.7 * Math.PI) / 180) * 1.25;

/**
 * The desk seen as the hero sees its floor, looking at `target`:
 * in a frame of width over height `aspect`, from far enough back that the
 * desk keeps the same size across whatever the frame's shape, `zoom` times
 * larger.
 */
export const deskCamera = (target: Vec3, aspect: number, zoom = 1) =>
  orbitView({
    target,
    distance: SPAN / zoom / aspect / (2 * Math.tan((FOV * Math.PI) / 360)),
    elevation: ELEVATION,
    azimuth: AZIMUTH,
    fov: FOV,
  });
