import { slerp } from "@/ui/graphics/quaternion/slerp";
import type { Quat } from "@/ui/graphics/quaternion/quat";
import type { Vec3 } from "@/ui/graphics/vector/vec3";

/**
 * A solid's motion recorded from a simulation: `rate` frames a second, each
 * seven numbers, its position then its orientation as a quaternion (x, y, z, w).
 */
export type BakedTrack = { rate: number; frames: ReadonlyArray<number> };

/** Where the track has the solid `time` seconds in, between recorded frames; held at its last frame after it ends. */
export function sampleTrack({ rate, frames }: BakedTrack, time: number): { position: Vec3; quaternion: Quat } {
  const last = frames.length / 7 - 1;
  const at = Math.min(Math.max(time * rate, 0), last);
  const i = Math.min(Math.floor(at), last - 1);
  const t = at - i;
  const f = (frame: number, k: number) => frames[frame * 7 + k];
  const lerp = (k: number) => f(i, k) + (f(i + 1, k) - f(i, k)) * t;
  const from: Quat = [f(i, 3), f(i, 4), f(i, 5), f(i, 6)];
  const to: Quat = [f(i + 1, 3), f(i + 1, 4), f(i + 1, 5), f(i + 1, 6)];
  return { position: [lerp(0), lerp(1), lerp(2)], quaternion: slerp(from, to, t) };
}
