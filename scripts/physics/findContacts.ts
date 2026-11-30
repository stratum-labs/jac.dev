import { add } from "@/ui/graphics/vector/add";
import { cross } from "@/ui/graphics/vector/cross";
import { magnitude } from "@/ui/graphics/vector/magnitude";
import { scale } from "@/ui/graphics/vector/scale";
import { subtract } from "@/ui/graphics/vector/subtract";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";
import type { SphereBody, Surface } from "./SphereBody";

/** The bodies the solver works on: a world of them over a floor at `floor`. */
type World = { bodies: SphereBody[]; floor: number };

/** Where two bodies (or a body and the floor, with no `other`) touch, each one's arm from its centre to the point, and the impulses the solver builds up there. */
export type Contact = {
  body: SphereBody;
  other?: SphereBody;
  normal: Vec3;
  bodyArm: Vec3;
  otherArm: Vec3;
  depth: number;
  restitution: number;
  friction: number;
  tangents: [Vec3, Vec3];
  targetSpeed: number;
  normalImpulse: number;
  tangentImpulse: [number, number];
};

/** Every place a sphere is sunk into the floor or into another body's sphere, skipping pairs too far apart to touch. */
export function findContacts(world: World): Contact[] {
  const contacts: Contact[] = [];
  const placed = world.bodies.map((body) => body.placed());
  world.bodies.forEach((body, bodyIndex) => {
    placed[bodyIndex].forEach(({ centre, radius }) => {
      const depth = world.floor + radius - centre[1];
      if (depth <= 0 || body.asleep) return;
      const point: Vec3 = [centre[0], world.floor, centre[2]];
      contacts.push(contact(body, undefined, [0, 1, 0], subtract(point, body.position), [0, 0, 0], depth, body.surface, body.surface));
    });
    for (let otherIndex = bodyIndex + 1; otherIndex < world.bodies.length; otherIndex++) {
      const other = world.bodies[otherIndex];
      if (body.asleep && other.asleep) continue;
      if (magnitude(subtract(body.position, other.position)) > body.reach + other.reach) continue;
      for (const bodySphere of placed[bodyIndex])
        for (const otherSphere of placed[otherIndex]) {
          const delta = subtract(bodySphere.centre, otherSphere.centre);
          const distance = magnitude(delta);
          const depth = bodySphere.radius + otherSphere.radius - distance;
          if (depth <= 0 || distance < 1e-9) continue;
          const normal = scale(delta, 1 / distance);
          const point = add(otherSphere.centre, scale(normal, otherSphere.radius - depth / 2));
          contacts.push(contact(body, other, normal, subtract(point, body.position), subtract(point, other.position), depth, body.surface, other.surface));
        }
    }
  });
  return contacts;
}

function contact(body: SphereBody, other: SphereBody | undefined, normal: Vec3, bodyArm: Vec3, otherArm: Vec3, depth: number, bodySurface: Surface, otherSurface: Surface): Contact {
  return {
    body,
    other,
    normal,
    bodyArm,
    otherArm,
    depth,
    restitution: other ? Math.min(bodySurface.restitution, otherSurface.restitution) : bodySurface.restitution,
    friction: other ? Math.sqrt(bodySurface.friction * otherSurface.friction) : bodySurface.friction,
    tangents: basis(normal),
    targetSpeed: 0,
    normalImpulse: 0,
    tangentImpulse: [0, 0],
  };
}

/** Two directions square to `normal` and to each other, for friction to act along. */
function basis(normal: Vec3): [Vec3, Vec3] {
  const helper: Vec3 = Math.abs(normal[0]) < 0.6 ? [1, 0, 0] : [0, 0, 1];
  const tangent = cross(normal, helper);
  const length = magnitude(tangent);
  const unitTangent = scale(tangent, 1 / length);
  return [unitTangent, cross(normal, unitTangent)];
}
