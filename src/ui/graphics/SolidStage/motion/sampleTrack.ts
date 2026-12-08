import { slerp } from "@/ui/graphics/quaternion/slerp";
import type { Quat } from "@/ui/graphics/quaternion/Quat";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";

/**
 * A solid's motion recorded from a simulation: `rate` frames a second, each
 * seven numbers, its position then its orientation as a quaternion (x, y, z, w).
 */
export type BakedTrack = { rate: number; frames: ReadonlyArray<number> };

/** Where the track has the solid `time` seconds in, between recorded frames; held at its last frame after it ends. */
export function sampleTrack({ rate, frames }: BakedTrack, time: number): { position: Vec3; quaternion: Quat } {
  const last = frames.length / 7 - 1;
  const at = Math.min(Math.max(time * rate, 0), last);
  const before = Math.min(Math.floor(at), last - 1);
  const share = at - before;
  const entry = (frame: number, slot: number) => frames[frame * 7 + slot];
  const lerp = (slot: number) => entry(before, slot) + (entry(before + 1, slot) - entry(before, slot)) * share;
  const from: Quat = [entry(before, 3), entry(before, 4), entry(before, 5), entry(before, 6)];
  const to: Quat = [entry(before + 1, 3), entry(before + 1, 4), entry(before + 1, 5), entry(before + 1, 6)];
  return { position: [lerp(0), lerp(1), lerp(2)], quaternion: slerp(from, to, share) };
}
