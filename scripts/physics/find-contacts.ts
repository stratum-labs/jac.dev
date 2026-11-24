import { add } from "@/ui/graphics/vector/add";
import { cross } from "@/ui/graphics/vector/cross";
import { magnitude } from "@/ui/graphics/vector/magnitude";
import { scale } from "@/ui/graphics/vector/scale";
import { subtract } from "@/ui/graphics/vector/subtract";
import type { Vec3 } from "@/ui/graphics/vector/vec3";
import type { SphereBody, Surface } from "./sphere-body";

/** The bodies the solver works on: a world of them over a floor at `floor`. */
type World = { bodies: SphereBody[]; floor: number };

/** Where two bodies (or a body and the floor, with no `b`) touch, and the impulses the solver builds up there. */
export type Contact = {
  a: SphereBody;
  b?: SphereBody;
  normal: Vec3;
  ra: Vec3;
  rb: Vec3;
  depth: number;
  restitution: number;
  friction: number;
  tangents: [Vec3, Vec3];
  target: number;
  normalImpulse: number;
  tangentImpulse: [number, number];
};

/** Two directions square to `n` and to each other, for friction to act along. */
function basis(n: Vec3): [Vec3, Vec3] {
  const helper: Vec3 = Math.abs(n[0]) < 0.6 ? [1, 0, 0] : [0, 0, 1];
  const t1 = cross(n, helper);
  const l = magnitude(t1);
  const u = scale(t1, 1 / l);
  return [u, cross(n, u)];
}

function contact(a: SphereBody, b: SphereBody | undefined, normal: Vec3, ra: Vec3, rb: Vec3, depth: number, sa: Surface, sb: Surface): Contact {
  return {
    a,
    b,
    normal,
    ra,
    rb,
    depth,
    restitution: b ? Math.min(sa.restitution, sb.restitution) : sa.restitution,
    friction: b ? Math.sqrt(sa.friction * sb.friction) : sa.friction,
    tangents: basis(normal),
    target: 0,
    normalImpulse: 0,
    tangentImpulse: [0, 0],
  };
}

/** Every place a sphere is sunk into the floor or into another body's sphere, skipping pairs too far apart to touch. */
export function findContacts(world: World): Contact[] {
  const contacts: Contact[] = [];
  const placed = world.bodies.map((body) => body.placed());
  world.bodies.forEach((a, i) => {
    placed[i].forEach(({ centre, radius }) => {
      const depth = world.floor + radius - centre[1];
      if (depth <= 0 || a.asleep) return;
      const point: Vec3 = [centre[0], world.floor, centre[2]];
      contacts.push(contact(a, undefined, [0, 1, 0], subtract(point, a.position), [0, 0, 0], depth, a.surface, a.surface));
    });
    for (let j = i + 1; j < world.bodies.length; j++) {
      const b = world.bodies[j];
      if (a.asleep && b.asleep) continue;
      if (magnitude(subtract(a.position, b.position)) > a.reach + b.reach) continue;
      for (const sa of placed[i])
        for (const sb of placed[j]) {
          const delta = subtract(sa.centre, sb.centre);
          const distance = magnitude(delta);
          const depth = sa.radius + sb.radius - distance;
          if (depth <= 0 || distance < 1e-9) continue;
          const normal = scale(delta, 1 / distance);
          const point = add(sb.centre, scale(normal, sb.radius - depth / 2));
          contacts.push(contact(a, b, normal, subtract(point, a.position), subtract(point, b.position), depth, a.surface, b.surface));
        }
    }
  });
  return contacts;
}
