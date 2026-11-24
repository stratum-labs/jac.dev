import { mat3, type Q } from "./mat3";
import { vec3, type V3 } from "./vec3";

/** One sphere of a body, in the body's own frame. */
export type Ball = { at: V3; radius: number };

/** How a body meets the floor and other bodies. */
export type Surface = { restitution: number; friction: number; rollingDrag: number };

/**
 * A rigid cluster of solid spheres of one density, and how it is moving.
 * Overlapping spheres count twice, which weights mass toward the hub and
 * joints, much as a moulding is thick there.
 */
export class SphereBody {
  balls: Ball[];
  surface: Surface;
  invMass: number;
  /** Inverse inertia in the body's frame, row-major 3×3, about its centre of mass. */
  invInertia: number[];
  position: V3;
  orientation: Q;
  velocity: V3;
  spin: V3;
  /** Bounding radius about the centre of mass, for skipping far pairs. */
  reach: number;
  asleep: boolean;
  stillFor: number;

  /**
   * @param balls The spheres it is made of, in its own frame.
   * @param density Mass per unit volume, the same throughout.
   * @param surface How it bounces, grips and rolls.
   * @param position Where its own frame's origin starts, in the world.
   * @param orientation How its own frame starts out turned.
   */
  constructor(balls: Ball[], density: number, surface: Surface, position: V3, orientation: Q) {
    const masses = balls.map(({ radius }) => density * (4 / 3) * Math.PI * radius ** 3);
    const mass = masses.reduce((sum, m) => sum + m, 0);
    const centre = balls.reduce<V3>((sum, ball, i) => vec3.add(sum, vec3.scale(ball.at, masses[i] / mass)), [0, 0, 0]);
    const centred = balls.map((ball) => ({ at: vec3.sub(ball.at, centre), radius: ball.radius }));
    const inertia = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    centred.forEach(({ at, radius }, k) => {
      const m = masses[k];
      const own = 0.4 * m * radius * radius;
      const r2 = vec3.dot(at, at);
      for (let row = 0; row < 3; row++)
        for (let col = 0; col < 3; col++)
          inertia[row * 3 + col] += (row === col ? own + m * r2 : 0) - m * at[row] * at[col];
    });
      this.balls = centred;
      this.surface = surface;
      this.invMass = 1 / mass;
      this.invInertia = mat3.invert(inertia);
      this.position = position;
      this.orientation = orientation;
      this.velocity = [0, 0, 0];
      this.spin = [0, 0, 0];
      this.reach = Math.max(...centred.map(({ at, radius }) => vec3.length(at) + radius));
      this.asleep = false;
      this.stillFor = 0;
  }

  /** Where each of its spheres is now. */
  placed(): { centre: V3; radius: number }[] {
    const m = mat3.fromQuaternion(this.orientation);
    return this.balls.map(({ at, radius }) => ({ centre: vec3.add(this.position, mat3.apply(m, at)), radius }));
  }
}
