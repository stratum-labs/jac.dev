import type { Vec3 } from "@/ui/graphics/solid-stage/stage-types";

/**
 * A slow sway about a resting orientation that never quite repeats and never
 * turns far: `amount` radians either way about x and y, a touch about z.
 *
 * @param time The stage's time, in seconds.
 * @param rest The orientation it sways about, as angles in radians.
 * @param amount How far it sways about x and y, in radians.
 */
export function rock(time: number, rest: Vec3 = [0, 0, 0], amount = 0.42): Vec3 {
  return [
    rest[0] + amount * Math.sin(time * 0.31),
    rest[1] + amount * Math.sin(time * 0.23 + 1.2),
    rest[2] + 0.06 * Math.sin(time * 0.17),
  ];
}
