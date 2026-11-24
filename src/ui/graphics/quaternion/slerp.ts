import type { Quat } from "@/ui/graphics/solid-stage/stage-types";

/** The turn `t` of the way from `a` to `b` (0 to 1) along the shorter arc. */
export function slerp(a: Quat, b: Quat, t: number): Quat {
  let [bx, by, bz, bw] = b;
  let cos = a[0] * bx + a[1] * by + a[2] * bz + a[3] * bw;
  if (cos < 0) [bx, by, bz, bw, cos] = [-bx, -by, -bz, -bw, -cos];
  if (cos > 0.9995) {
    const mix: Quat = [a[0] + (bx - a[0]) * t, a[1] + (by - a[1]) * t, a[2] + (bz - a[2]) * t, a[3] + (bw - a[3]) * t];
    const length = Math.hypot(...mix);
    return [mix[0] / length, mix[1] / length, mix[2] / length, mix[3] / length];
  }
  const angle = Math.acos(cos);
  const wa = Math.sin((1 - t) * angle) / Math.sin(angle);
  const wb = Math.sin(t * angle) / Math.sin(angle);
  return [a[0] * wa + bx * wb, a[1] * wa + by * wb, a[2] * wa + bz * wb, a[3] * wa + bw * wb];
}
