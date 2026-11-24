import { applyMat3 } from "@/ui/graphics/mat3/apply-mat3";
import { invertMat3 } from "@/ui/graphics/mat3/invert-mat3";
import type { Mat3 } from "@/ui/graphics/mat3/mat3";
import type { Quat } from "@/ui/graphics/quaternion/quat";
import { toMat3 } from "@/ui/graphics/quaternion/to-mat3";
import { add } from "@/ui/graphics/vector/add";
import { dot } from "@/ui/graphics/vector/dot";
import { magnitude } from "@/ui/graphics/vector/magnitude";
import { scale } from "@/ui/graphics/vector/scale";
import { subtract } from "@/ui/graphics/vector/subtract";
import type { Vec3 } from "@/ui/graphics/vector/vec3";

/** One sphere of a body, in the body's own frame. */
export type BodySphere = { at: Vec3; radius: number };

/** How a body meets the floor and other bodies. */
export type Surface = { restitution: number; friction: number; rollingDrag: number };

/**
 * A rigid cluster of solid spheres of one density, and how it is moving.
 * Overlapping spheres count twice, which weights mass toward the hub and
 * joints, much as a moulding is thick there.
 */
export class SphereBody {
  spheres: BodySphere[];
  surface: Surface;
  invMass: number;
  /** Inverse inertia in the body's frame, row-major 3×3, about its centre of mass. */
  invInertia: Mat3;
  position: Vec3;
  orientation: Quat;
  velocity: Vec3;
  spin: Vec3;
  /** Bounding radius about the centre of mass, for skipping far pairs. */
  reach: number;
  asleep: boolean;
  stillFor: number;

  /**
   * @param spheres The spheres it is made of, in its own frame.
   * @param density Mass per unit volume, the same throughout.
   * @param surface How it bounces, grips and rolls.
   * @param position Where its own frame's origin starts, in the world.
   * @param orientation How its own frame starts out turned.
   */
  constructor(spheres: BodySphere[], density: number, surface: Surface, position: Vec3, orientation: Quat) {
    const masses = spheres.map(({ radius }) => density * (4 / 3) * Math.PI * radius ** 3);
    const mass = masses.reduce((sum, m) => sum + m, 0);
    const centre = spheres.reduce<Vec3>((sum, ball, i) => add(sum, scale(ball.at, masses[i] / mass)), [0, 0, 0]);
    const centred = spheres.map((ball) => ({ at: subtract(ball.at, centre), radius: ball.radius }));
    const inertia: Mat3 = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    centred.forEach(({ at, radius }, k) => {
      const m = masses[k];
      const own = 0.4 * m * radius * radius;
      const r2 = dot(at, at);
      for (let row = 0; row < 3; row++)
        for (let col = 0; col < 3; col++)
          inertia[row * 3 + col] += (row === col ? own + m * r2 : 0) - m * at[row] * at[col];
    });
      this.spheres = centred;
      this.surface = surface;
      this.invMass = 1 / mass;
      this.invInertia = invertMat3(inertia);
      this.position = position;
      this.orientation = orientation;
      this.velocity = [0, 0, 0];
      this.spin = [0, 0, 0];
      this.reach = Math.max(...centred.map(({ at, radius }) => magnitude(at) + radius));
      this.asleep = false;
      this.stillFor = 0;
  }

  /** Where each of its spheres is now. */
  placed(): { centre: Vec3; radius: number }[] {
    const m = toMat3(this.orientation);
    return this.spheres.map(({ at, radius }) => ({ centre: add(this.position, applyMat3(m, at)), radius }));
  }
}
