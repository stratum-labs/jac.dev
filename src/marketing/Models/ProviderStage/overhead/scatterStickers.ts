import type { ScenePose } from "@/marketing/Models/ProviderStage/SceneClock";
import { stickerSize } from "@/marketing/Models/ProviderStage/stickers/stickerSize";
import { axisAngle } from "@/ui/graphics/quaternion/axisAngle";
import { seededRandom } from "@/ui/graphics/random/seededRandom";
import { fromFrame } from "@/ui/graphics/SolidStage/camera/fromFrame";
import { toFrame } from "@/ui/graphics/SolidStage/camera/toFrame";
import type { StageView } from "@/ui/graphics/SolidStage/stageTypes";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";

/** A box over the frame, by its edges as shares of the frame's width and height from its top left. */
export type FrameRect = { left: number; top: number; right: number; bottom: number };

/**
 * How stickers are scattered: over the whole of the view's frame of width
 * over height `aspect`, none under `clear`; `size` times a sticker's own
 * size, reaching `reach` desk units from its middle each way; their middles
 * at least `spacing` desk units apart.
 */
export type ScatterOptions = { aspect: number; clear?: FrameRect; size: number; reach: number; spacing: number; seed: number };

type Point = readonly [x: number, z: number];
/** A sticker's box in the frame, by its edges in frame units (-1 to 1 each way, up positive). */
type FrameBounds = { left: number; right: number; bottom: number; top: number };

/** Throws tried before giving up on fitting every sticker. */
const MAX_TRIES = 20000;
/** Spots thrown for each sticker, the one with the most room to the others kept: the more, the more evenly they spread. */
const BEST_OF = 24;
/** Every this many throws without room, stickers may lie this much closer: so there is always room for every one. */
const CROWD = { every: 2500, closer: 0.95 };
/** Room kept between a sticker and the frame's edge, in frame units. */
const EDGE_ROOM = 0.03;
/** How far askew a sticker lies from upright on screen, in radians across. */
const ASKEW = 1.1;
/** A hair more height for each later sticker, so none ever shares a plane with another. */
const LAYER_GAP = 0.0008;

/**
 * `count` stickers scattered over the desk as seen from above: anywhere in
 * the frame, wholly in sight, none under the copy, each roughly upright on
 * screen but askew. Each goes in the roomiest of several spots thrown for
 * it, so they spread evenly rather than bunching. None if they don't all fit.
 */
export function scatterStickers(count: number, view: StageView, options: ScatterOptions): ScenePose[] | undefined {
  const random = seededRandom(options.seed);
  const placed: Point[] = [];
  for (let tries = 0; placed.length < count && tries < MAX_TRIES; tries += BEST_OF) {
    const near = options.spacing * CROWD.closer ** Math.floor(tries / CROWD.every);
    const spot = roomiestSpot(view, options, placed, near, random);
    if (spot) placed.push(spot);
  }
  if (placed.length < count) return undefined;
  return placed.map((point, i) => lyingPose(view, options, point, i, random));
}

/** Of `BEST_OF` spots thrown at random over the frame, the one farthest from every placed sticker that fits in sight, clear of the copy and at least `near` from the rest; none if no spot fits. */
function roomiestSpot(view: StageView, options: ScatterOptions, placed: ReadonlyArray<Point>, near: number, random: () => number): Point | undefined {
  let best: { spot: Point; room: number } | undefined;
  for (let thrown = 0; thrown < BEST_OF; thrown++) {
    const [x, , z] = fromFrame(view, options.aspect, [random() * 2 - 1, random() * 2 - 1]);
    const room = Math.min(...placed.map(([placedX, placedZ]) => Math.hypot(placedX - x, placedZ - z)));
    if (room > near && (!best || room > best.room) && fitsFrame(frameBounds(view, options, [x, z]), options.clear)) best = { spot: [x, z], room };
  }
  return best?.spot;
}

/** The box in the frame a sticker lying at `point` might cover, turned any way: its reach out to the corners. */
function frameBounds(view: StageView, { aspect, reach }: ScatterOptions, [x, z]: Point): FrameBounds {
  const corner = reach * Math.SQRT2;
  const seen = [[x - corner, z], [x + corner, z], [x, z - corner], [x, z + corner]].map(([cornerX, cornerZ]) => toFrame(view, aspect, [cornerX, 0, cornerZ]));
  const across = seen.map(([frameX]) => frameX);
  const up = seen.map(([, frameY]) => frameY);
  return { left: Math.min(...across), right: Math.max(...across), bottom: Math.min(...up), top: Math.max(...up) };
}

/** Whether a sticker's box is wholly inside the frame, with room at its edges, and clear of `clear`. */
function fitsFrame(bounds: FrameBounds, clear: FrameRect | undefined): boolean {
  const inside = bounds.left > -1 + EDGE_ROOM && bounds.right < 1 - EDGE_ROOM && bounds.bottom > -1 + EDGE_ROOM && bounds.top < 1 - EDGE_ROOM;
  return inside && !(clear && overlaps(bounds, clear));
}

/** Whether a box in frame units and one in shares of the frame overlap. */
function overlaps(bounds: FrameBounds, rect: FrameRect): boolean {
  const [left, right] = [rect.left * 2 - 1, rect.right * 2 - 1];
  const [top, bottom] = [1 - rect.top * 2, 1 - rect.bottom * 2];
  return bounds.left < right && bounds.right > left && bounds.bottom < top && bounds.top > bottom;
}

/** The `i`th sticker lying flat at `point`, turned to face the camera, askew by a random amount. */
function lyingPose(view: StageView, { size }: ScatterOptions, [x, z]: Point, i: number, random: () => number): ScenePose {
  const thickness = 2 * stickerSize.half * stickerSize.thin * size;
  const yaw = Math.atan2(view.position[0] - x, view.position[2] - z) + (random() - 0.5) * ASKEW;
  const position: Vec3 = [x, thickness / 2 + LAYER_GAP * i, z];
  return { position, quaternion: axisAngle([0, 1, 0], yaw), scale: [size, stickerSize.thin * size, size] };
}
