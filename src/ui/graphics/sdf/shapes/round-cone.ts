import type { Sdf } from "@/ui/graphics/sdf/sdf";

/** A cone from a (radius r1) to b (radius r2) with both ends rounded: a tapered rod. */
export function roundCone(
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
  r1: number,
  r2: number,
): Sdf {
  const bax = bx - ax;
  const bay = by - ay;
  const baz = bz - az;
  const l2 = bax * bax + bay * bay + baz * baz;
  const rr = r1 - r2;
  const a2 = l2 - rr * rr;
  const il2 = 1 / l2;
  return (x, y, z) => {
    const pax = x - ax;
    const pay = y - ay;
    const paz = z - az;
    const along = pax * bax + pay * bay + paz * baz;
    const past = along - l2;
    const qx = pax * l2 - bax * along;
    const qy = pay * l2 - bay * along;
    const qz = paz * l2 - baz * along;
    const x2 = qx * qx + qy * qy + qz * qz;
    const y2 = along * along * l2;
    const z2 = past * past * l2;
    const k = Math.sign(rr) * rr * rr * x2;
    if (Math.sign(past) * a2 * z2 > k) return Math.sqrt(x2 + z2) * il2 - r2;
    if (Math.sign(along) * a2 * y2 < k) return Math.sqrt(x2 + y2) * il2 - r1;
    return (Math.sqrt(x2 * a2 * il2) + along * rr) * il2 - r1;
  };
}
