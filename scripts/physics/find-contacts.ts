import type { SphereBody, Surface } from "./sphere-body";
import { vec3, type V3 } from "./vec3";

/** The bodies the solver works on: a world of them over a floor at `floor`. */
type World = { bodies: SphereBody[]; floor: number };

/** Where two bodies (or a body and the floor, with no `b`) touch, and the impulses the solver builds up there. */
export type Contact = {
  a: SphereBody;
  b?: SphereBody;
  normal: V3;
  ra: V3;
  rb: V3;
  depth: number;
  restitution: number;
  friction: number;
  tangents: [V3, V3];
  target: number;
  normalImpulse: number;
  tangentImpulse: [number, number];
};

/** Two directions square to `n` and to each other, for friction to act along. */
function basis(n: V3): [V3, V3] {
  const helper: V3 = Math.abs(n[0]) < 0.6 ? [1, 0, 0] : [0, 0, 1];
  const t1 = vec3.cross(n, helper);
  const l = vec3.length(t1);
  const u = vec3.scale(t1, 1 / l);
  return [u, vec3.cross(n, u)];
}

function contact(a: SphereBody, b: SphereBody | undefined, normal: V3, ra: V3, rb: V3, depth: number, sa: Surface, sb: Surface): Contact {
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
      const point: V3 = [centre[0], world.floor, centre[2]];
      contacts.push(contact(a, undefined, [0, 1, 0], vec3.sub(point, a.position), [0, 0, 0], depth, a.surface, a.surface));
    });
    for (let j = i + 1; j < world.bodies.length; j++) {
      const b = world.bodies[j];
      if (a.asleep && b.asleep) continue;
      if (vec3.length(vec3.sub(a.position, b.position)) > a.reach + b.reach) continue;
      for (const sa of placed[i])
        for (const sb of placed[j]) {
          const delta = vec3.sub(sa.centre, sb.centre);
          const distance = vec3.length(delta);
          const depth = sa.radius + sb.radius - distance;
          if (depth <= 0 || distance < 1e-9) continue;
          const normal = vec3.scale(delta, 1 / distance);
          const point = vec3.add(sb.centre, vec3.scale(normal, sb.radius - depth / 2));
          contacts.push(contact(a, b, normal, vec3.sub(point, a.position), vec3.sub(point, b.position), depth, a.surface, b.surface));
        }
    }
  });
  return contacts;
}
