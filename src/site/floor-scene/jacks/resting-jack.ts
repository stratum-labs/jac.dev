import { jackShadow } from "@/site/floor-scene/jacks/jack-shadow";
import { floorSceneLayout } from "@/site/floor-scene/floor-scene-layout";
import { jackAnchors } from "@/site/floor-scene/jacks/jack-anchors";
import { jackMarkResting } from "@/site/mark/jack-mark-resting";
import { jackMarkSolid } from "@/site/mark/jack-mark-solid";
import type { StagePiece } from "@/ui/graphics/solid-stage/solid-stage";
import type { Pose, SchemeFinish } from "@/ui/graphics/solid-stage/stage-types";

const { floor: FLOOR, jackSize: SIZE } = floorSceneLayout;

/** A jack lying at rest on the floor, centred over (x, z) in `finish`, turned `yaw` radians about the vertical. */
export function restingJack({ x, z, yaw }: { x: number; z: number; yaw: number }, finish: SchemeFinish): StagePiece {
  return {
    solid: jackMarkResting.sdf,
    extent: jackMarkSolid.extent,
    tone: "body",
    finish,
    pose: (): Pose => ({
      position: [x, FLOOR + jackMarkResting.lift * SIZE, z],
      rotation: [0, yaw, 0],
      scale: [SIZE, SIZE, SIZE],
    }),
    // A faint pool under its footprint, where its three ends meet the floor.
    shadow: () => ({ position: [x, FLOOR, z], radius: jackShadow.across * SIZE, opacity: jackShadow.opacity }),
    // Nudged, it spins where it stands rather than tipping through the floor.
    drag: "upright",
    anchors: jackAnchors.resting,
  };
}
