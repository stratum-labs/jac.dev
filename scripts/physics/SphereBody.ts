import { applyMat3 } from "@/ui/graphics/mat3/applyMat3";
import { invertMat3 } from "@/ui/graphics/mat3/invertMat3";
import type { Mat3 } from "@/ui/graphics/mat3/Mat3";
import type { Quat } from "@/ui/graphics/quaternion/Quat";
import { toMat3 } from "@/ui/graphics/quaternion/toMat3";
import { add } from "@/ui/graphics/vector/add";
import { dot } from "@/ui/graphics/vector/dot";
import { magnitude } from "@/ui/graphics/vector/magnitude";
import { scale } from "@/ui/graphics/vector/scale";
import { subtract } from "@/ui/graphics/vector/subtract";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";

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
  /** The spheres it is made of, centred on its centre of mass, in its own frame. */
  spheres: BodySphere[];
  /** How it bounces, grips and rolls. */
  surface: Surface;
  /** One over its mass: 0 would make it immovable. */
  invMass: number;
  /** Inverse inertia in the body's frame, row-major 3×3, about its centre of mass. */
  invInertia: Mat3;
  /** Where its centre of mass is, in the world. */
  position: Vec3;
  /** How its own frame is turned in the world. */
  orientation: Quat;
  /** How fast its centre of mass moves, in units a second. */
  velocity: Vec3;
  /** How fast it turns about each world axis, in radians a second. */
  spin: Vec3;
  /** Bounding radius about the centre of mass, for skipping far pairs. */
  reach: number;
  /** At rest and left out of the solve until something hits it hard enough to wake it. */
  asleep: boolean;
  /** How long it has stayed slower than the world's sleep speeds, in seconds. */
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
    const mass = masses.reduce((sum, sphereMass) => sum + sphereMass, 0);
    const centre = spheres.reduce<Vec3>((sum, sphere, i) => add(sum, scale(sphere.at, masses[i] / mass)), [0, 0, 0]);
    const centred = spheres.map((sphere) => ({ at: subtract(sphere.at, centre), radius: sphere.radius }));
    const inertia: Mat3 = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    centred.forEach(({ at, radius }, index) => {
      const sphereMass = masses[index];
      const own = 0.4 * sphereMass * radius * radius;
      const distanceSquared = dot(at, at);
      for (let row = 0; row < 3; row++)
        for (let col = 0; col < 3; col++)
          inertia[row * 3 + col] += (row === col ? own + sphereMass * distanceSquared : 0) - sphereMass * at[row] * at[col];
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
    const rotation = toMat3(this.orientation);
    return this.spheres.map(({ at, radius }) => ({ centre: add(this.position, applyMat3(rotation, at)), radius }));
  }
}
