import type { Vec3 } from "@/ui/graphics/vector/vec3";

/** How fast it sways about x, y and z, in radians a second: unrelated rates, so the sway never quite repeats. */
const RATES = [0.31, 0.23, 0.17] as const;
/** Where the y sway starts in its swing, so the two big sways are never in step. */
const Y_PHASE = 1.2;
/** How far it twists about z, in radians: a touch. */
const TWIST = 0.06;

/**
 * A slow sway about a resting orientation that never quite repeats and never
 * turns far: `amount` radians either way about x and y, a touch about z.
 *
 * @param time The stage's time, in seconds.
 * @param rest The orientation it sways about, as angles in radians.
 * @param amount How far it sways about x and y, in radians.
 */
export function rockingRotation(time: number, rest: Vec3 = [0, 0, 0], amount = 0.42): Vec3 {
  return [
    rest[0] + amount * Math.sin(time * RATES[0]),
    rest[1] + amount * Math.sin(time * RATES[1] + Y_PHASE),
    rest[2] + TWIST * Math.sin(time * RATES[2]),
  ];
}
