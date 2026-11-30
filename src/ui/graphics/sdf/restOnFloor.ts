import type { Mat3 } from "@/ui/graphics/mat3/Mat3";
import { cross } from "@/ui/graphics/vector/cross";
import { dot } from "@/ui/graphics/vector/dot";
import { normalize } from "@/ui/graphics/vector/normalize";
import { scale } from "@/ui/graphics/vector/scale";
import { subtract } from "@/ui/graphics/vector/subtract";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";

/** A rounded end a solid can stand on: the centre of its curve and the curve's radius. */
export type Foot = { centre: Vec3; radius: number };

/**
 * How a solid sits when set down on three of its rounded ends: the rotation
 * that brings all three onto a level floor, and how high above that floor the
 * solid's origin then sits. The ends are given in the solid's own space.
 */
export function restOnFloor(feet: readonly [Foot, Foot, Foot]): { rotation: Mat3; lift: number } {
  // "Up" starts pointing away from the feet; each pass finds the plane that
  // touches all three ends from below and takes its normal as the new "up".
  let up = normalize(feet.reduce<Vec3>((sum, foot) => subtract(sum, foot.centre), [0, 0, 0]));
  let contacts: Vec3[] = [];
  for (let pass = 0; pass < 32; pass++) {
    contacts = feet.map(({ centre, radius }) => subtract(centre, scale(up, radius)));
    let normal = normalize(cross(subtract(contacts[1], contacts[0]), subtract(contacts[2], contacts[0])));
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
  const oneMinusCos = 1 - cos;
  return {
    rotation: [
      oneMinusCos * x * x + cos, oneMinusCos * x * y - sin * z, oneMinusCos * x * z + sin * y,
      oneMinusCos * x * y + sin * z, oneMinusCos * y * y + cos, oneMinusCos * y * z - sin * x,
      oneMinusCos * x * z - sin * y, oneMinusCos * y * z + sin * x, oneMinusCos * z * z + cos,
    ],
    lift,
  };
}
