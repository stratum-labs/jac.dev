import { type Mat3 } from "@/ui/graphics/sdf/operations/rotate-by";

type Vec3 = readonly [x: number, y: number, z: number];

/** A rounded end a solid can stand on: the centre of its curve and the curve's radius. */
export type Foot = { centre: Vec3; radius: number };

const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: Vec3): Vec3 => {
  const length = Math.hypot(a[0], a[1], a[2]);
  return [a[0] / length, a[1] / length, a[2] / length];
};

/**
 * How a solid sits when set down on three of its rounded ends: the rotation
 * that brings all three onto a level floor, and how high above that floor the
 * solid's origin then sits. The ends are given in the solid's own space.
 */
export function restOnFloor(feet: readonly [Foot, Foot, Foot]): { rotation: Mat3; lift: number } {
  // "Up" starts pointing away from the feet; each pass finds the plane that
  // touches all three ends from below and takes its normal as the new "up".
  let up = unit(feet.reduce<Vec3>((sum, foot) => sub(sum, foot.centre), [0, 0, 0]));
  let contacts: Vec3[] = [];
  for (let pass = 0; pass < 32; pass++) {
    contacts = feet.map(({ centre, radius }) => sub(centre, [up[0] * radius, up[1] * radius, up[2] * radius]));
    let normal = unit(cross(sub(contacts[1], contacts[0]), sub(contacts[2], contacts[0])));
    if (dot(normal, up) < 0) normal = [-normal[0], -normal[1], -normal[2]];
    up = normal;
  }
  const lift = -dot(contacts[0], up);

  // The rotation taking "up" to +y, about the axis square to both (Rodrigues).
  const axis = cross(up, [0, 1, 0]);
  const sin = Math.hypot(axis[0], axis[1], axis[2]);
  const cos = up[1];
  if (sin < 1e-9) return { rotation: [1, 0, 0, 0, cos, 0, 0, 0, cos], lift };
  const [x, y, z] = [axis[0] / sin, axis[1] / sin, axis[2] / sin];
  const t = 1 - cos;
  return {
    rotation: [
      t * x * x + cos, t * x * y - sin * z, t * x * z + sin * y,
      t * x * y + sin * z, t * y * y + cos, t * y * z - sin * x,
      t * x * z - sin * y, t * y * z + sin * x, t * z * z + cos,
    ],
    lift,
  };
}
