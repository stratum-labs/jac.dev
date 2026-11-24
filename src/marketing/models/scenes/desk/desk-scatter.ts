import type { Placed } from "@/marketing/models/scenes/scene-clock";
import { stickerSize } from "@/marketing/models/scenes/stickers/sticker-size";
import { yawed } from "@/marketing/models/scenes/yawed";
import type { StageView, Vec3 } from "@/ui/graphics/solid-stage/stage-types";
import { toFrame } from "@/ui/graphics/solid-stage/camera/to-frame";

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

/** A small seeded source of random numbers in [0, 1), so the desk lies the same way every visit. */
function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * `count` stickers tossed onto a desk by hand, not set out: bunched toward
 * the middle and thinning out, some lying partly over others, each turned
 * roughly toward the camera but askew. One that lands over another rests on
 * it, a sticker's thickness higher for each it lies on.
 */
export function deskScatter(count: number, view: StageView, { centre, spread, aspect, spacing, size, seed }: TossOptions): Placed[] {
  const random = seeded(seed);
  // A normal draw (Box–Muller): most land near the middle, a few far out.
  const normal = () => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
  const placed: Array<[number, number]> = [];
  for (let tries = 0; placed.length < count && tries < 20000; tries++) {
    const [x, z] = [centre[0] + normal() * spread[0], centre[1] + normal() * spread[1]];
    const [fx, fy] = toFrame(view, aspect, [x, 0, z]);
    const seen = Math.abs(fx) < 0.84 && fy > -0.8 && fy < 0.72;
    // Late on, let them crowd closer and closer, so there is always room for every one.
    const near = spacing * 0.9 ** Math.floor(tries / 2500);
    if (seen && placed.every(([px, pz]) => Math.hypot(px - x, pz - z) > near)) placed.push([x, z]);
  }

  // How far apart two middles can be and the stickers still touch, and how thick one is.
  const touching = (stickerSize.width + 2 * stickerSize.border) * size * 0.9;
  const thickness = 2 * stickerSize.half * stickerSize.thin * size;
  const layers: number[] = [];
  return placed.map(([x, z], i): Placed => {
    // Tossed in order: it lies on whichever earlier ones it lands over.
    const under = placed.slice(0, i).map(([px, pz], j) => (Math.hypot(px - x, pz - z) < touching ? layers[j] + 1 : 0));
    layers.push(Math.max(0, ...under));
    const yaw = Math.atan2(view.position[0] - x, view.position[2] - z) + (random() - 0.5) * 1.8;
    const position: Vec3 = [x, thickness / 2 + layers[i] * thickness + 0.0008 * i, z];
    return { position, quaternion: yawed(yaw), scale: [size, stickerSize.thin * size, size] };
  });
}
