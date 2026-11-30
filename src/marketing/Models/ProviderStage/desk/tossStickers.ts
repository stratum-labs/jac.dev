import { axisAngle } from "@/ui/graphics/quaternion/axisAngle";
import { seededRandom } from "@/ui/graphics/random/seededRandom";
import type { ScenePose } from "@/marketing/Models/ProviderStage/SceneClock";
import { stickerSize } from "@/marketing/Models/ProviderStage/stickers/stickerSize";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";
import type { StageView } from "@/ui/graphics/SolidStage/stageTypes";
import { toFrame } from "@/ui/graphics/SolidStage/camera/toFrame";

/**
 * How stickers are tossed onto a desk: round a `centre` (x, z), most within
 * `spread` of it each way and fewer the farther out, all inside the view's
 * frame of width over height `aspect`; their middles at least `spacing`
 * apart, so they may overlap but never cover one another; `size` times a
 * sticker's own size.
 */
export type TossOptions = {
  centre: readonly [x: number, z: number];
  spread: readonly [x: number, z: number];
  aspect: number;
  spacing: number;
  size: number;
  seed: number;
};

/** Where a sticker's middle may land, in the frame's units (-1 to 1 each way): inside it, with room left round the sticker. */
const IN_FRAME = { across: 0.84, below: -0.8, above: 0.72 };
/** Throws tried before giving up on fitting every sticker. */
const MAX_TRIES = 20000;
/** Every this many throws without room, stickers may lie this much closer: so there is always room for every one. */
const CROWD = { every: 2500, closer: 0.9 };
/** Two stickers whose middles are within this share of their combined width overlap. */
const OVERLAP = 0.9;
/** How far askew a sticker lies from facing the camera, in radians across. */
const ASKEW = 1.8;
/** A hair more height for each later sticker, so none ever shares a plane with one it lies beside. */
const LAYER_GAP = 0.0008;

/**
 * `count` stickers tossed onto a desk by hand, not set out: bunched toward
 * the middle and thinning out, some lying partly over others, each turned
 * roughly toward the camera but askew. One that lands over another rests on
 * it, a sticker's thickness higher for each it lies on.
 */
export function tossStickers(count: number, view: StageView, { centre, spread, aspect, spacing, size, seed }: TossOptions): ScenePose[] {
  const random = seededRandom(seed);
  // A normal draw (Box–Muller): most land near the middle, a few far out.
  const normal = () => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
  const placed: Array<[number, number]> = [];
  for (let tries = 0; placed.length < count && tries < MAX_TRIES; tries++) {
    const [x, z] = [centre[0] + normal() * spread[0], centre[1] + normal() * spread[1]];
    const [frameX, frameY] = toFrame(view, aspect, [x, 0, z]);
    const seen = Math.abs(frameX) < IN_FRAME.across && frameY > IN_FRAME.below && frameY < IN_FRAME.above;
    const near = spacing * CROWD.closer ** Math.floor(tries / CROWD.every);
    if (seen && placed.every(([placedX, placedZ]) => Math.hypot(placedX - x, placedZ - z) > near)) placed.push([x, z]);
  }

  // How far apart two middles can be and the stickers still touch, and how thick one is.
  const touching = (stickerSize.width + 2 * stickerSize.border) * size * OVERLAP;
  const thickness = 2 * stickerSize.half * stickerSize.thin * size;
  const layers: number[] = [];
  return placed.map(([x, z], i): ScenePose => {
    // Tossed in order: it lies on whichever earlier ones it lands over.
    const under = placed.slice(0, i).map(([placedX, placedZ], j) => (Math.hypot(placedX - x, placedZ - z) < touching ? layers[j] + 1 : 0));
    layers.push(Math.max(0, ...under));
    const yaw = Math.atan2(view.position[0] - x, view.position[2] - z) + (random() - 0.5) * ASKEW;
    const position: Vec3 = [x, thickness / 2 + layers[i] * thickness + LAYER_GAP * i, z];
    return { position, quaternion: axisAngle([0, 1, 0], yaw), scale: [size, stickerSize.thin * size, size] };
  });
}
