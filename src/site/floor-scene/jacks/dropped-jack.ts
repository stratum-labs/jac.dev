import { jackShadow } from "@/site/floor-scene/jacks/jack-shadow";
import { floorDrop } from "@/site/floor-scene/floor-drop";
import { floorSceneLayout } from "@/site/floor-scene/floor-scene-layout";
import { jackAnchors } from "@/site/floor-scene/jacks/jack-anchors";
import { jackMarkResting } from "@/site/mark/jack-mark-resting";
import { jackMarkSolid } from "@/site/mark/jack-mark-solid";
import { sampleTrack } from "@/ui/graphics/solid-stage/motion/sample-track";
import type { StagePiece } from "@/ui/graphics/solid-stage/solid-stage";
import type { Pose, SchemeFinish } from "@/ui/graphics/solid-stage/stage-types";

const { floor: FLOOR, jackSize: SIZE } = floorSceneLayout;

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
  const track = floorDrop.tracks[index];
  const release = floorDrop.releases[index];
  const seen = floorDrop.seen[index] - opens;
  const restHeight = FLOOR + jackMarkResting.lift * SIZE;
  const at = (time: number) => sampleTrack(track, time + opens - release);
  return {
    solid: jackMarkSolid.sdf,
    extent: jackMarkSolid.extent,
    tone: "body",
    finish,
    pose: (time): Pose => {
      const { position, quaternion } = at(time);
      return { position, quaternion, scale: [SIZE, SIZE, SIZE] };
    },
    // Faint while it falls, the pool its three ends make once it is down.
    shadow: (time) => {
      const [x, y, z] = at(time).position;
      const opacity = time < seen ? 0 : jackShadow.opacity / (1 + jackShadow.fade * Math.max(0, y - restHeight));
      return { position: [x, FLOOR, z], radius: jackShadow.across * SIZE * (1 + jackShadow.growth * (y - restHeight)), opacity };
    },
    // Its shadow shows only once it does: none on the floor for a jack not yet in sight.
    castsShadow: (time) => time >= seen,
    drag: "upright",
    anchors: jackAnchors.falling,
  };
}
