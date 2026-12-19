import { jackShadow } from "@/site/floorScene/jacks/jackShadow";
import { floorDrop } from "@/site/floorScene/floorDrop";
import { floorSceneLayout } from "@/site/floorScene/floorSceneLayout";
import { jackAnchors } from "@/site/floorScene/jacks/jackAnchors";
import { jackMarkResting } from "@/site/Logo/mark/jackMarkResting";
import { jackMarkSolid } from "@/site/Logo/mark/jackMarkSolid";
import { TrackSampler } from "@/ui/graphics/SolidStage/motion/TrackSampler";
import type { StagePiece } from "@/ui/graphics/SolidStage/SolidStage";
import type { Pose, SchemeFinish } from "@/ui/graphics/SolidStage/stageTypes";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";

const { floor: FLOOR, jackSize: SIZE } = floorSceneLayout;
const SCALE: Vec3 = [SIZE, SIZE, SIZE];

/**
 * The `index`th jack let go from above and falling as baked, to rest where
 * `restingJack` would lie. The drop's clock runs `opens` seconds ahead of the
 * scene's, so the scene opens as the first of its jacks falls into sight: no
 * wait while they fall from the hand.
 *
 * @param index Which of `floorSceneLayout.jacks` it is.
 * @param finish What it is made of, by scheme.
 * @param opens How many seconds into its fall the scene opens.
 */
export function droppedJack(index: number, finish: SchemeFinish, opens: number): StagePiece {
  const fall = new TrackSampler(floorDrop.tracks[index], opens - floorDrop.releases[index]);
  const seen = floorDrop.seen[index] - opens;
  const restHeight = FLOOR + jackMarkResting.lift * SIZE;
  return {
    solid: jackMarkSolid.sdf,
    extent: jackMarkSolid.extent,
    tone: "body",
    finish,
    pose: (time): Pose => {
      const { position, quaternion } = fall.at(time);
      return { position, quaternion, scale: SCALE };
    },
    // Faint while it falls, the pool its three ends make once it is down.
    shadow: (time) => {
      const [x, y, z] = fall.at(time).position;
      const opacity = time < seen ? 0 : jackShadow.opacity / (1 + jackShadow.fade * Math.max(0, y - restHeight));
      return { position: [x, FLOOR, z], radius: jackShadow.across * SIZE * (1 + jackShadow.growth * (y - restHeight)), opacity };
    },
    // Its shadow shows only once it does: none on the floor for a jack not yet in sight.
    castsShadow: (time) => time >= seen,
    drag: "upright",
    anchors: jackAnchors.falling,
  };
}
