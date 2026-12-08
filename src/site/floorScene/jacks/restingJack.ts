import { jackShadow } from "@/site/floorScene/jacks/jackShadow";
import { floorSceneLayout } from "@/site/floorScene/floorSceneLayout";
import { jackAnchors } from "@/site/floorScene/jacks/jackAnchors";
import { jackMarkResting } from "@/site/Logo/mark/jackMarkResting";
import { jackMarkSolid } from "@/site/Logo/mark/jackMarkSolid";
import type { StagePiece } from "@/ui/graphics/SolidStage/SolidStage";
import type { Pose, SchemeFinish } from "@/ui/graphics/SolidStage/stageTypes";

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
