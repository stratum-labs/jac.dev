import { type Contact, findContacts } from "./find-contacts";
import { mat3, type Q } from "./mat3";
import type { SphereBody } from "./sphere-body";
import { vec3, type V3 } from "./vec3";

/** Speeds below which a body counts as still, and how long it must stay so to sleep. */
type Sleep = { speed: number; spin: number; after: number };

const ITERATIONS = 24;
/** Approach speeds below this land dead rather than bouncing, so resting contacts don't buzz. */
const BOUNCE_ABOVE = 0.8;
/** Overlap left alone, and the share of the rest removed each step. */
const SLOP = 0.0004;
const PROJECT = 0.8;

const inverseInertiaWorld = (body: SphereBody, m: number[], v: V3): V3 =>
  body.asleep ? [0, 0, 0] : mat3.apply(m, mat3.apply(body.invInertia, mat3.applyTransposed(m, v)));
const invMassOf = (body: SphereBody) => (body.asleep ? 0 : body.invMass);


function velocityAt(body: SphereBody | undefined, r: V3): V3 {
  if (!body) return [0, 0, 0];
  return vec3.add(body.velocity, vec3.cross(body.spin, r));
}

function applyImpulse(body: SphereBody | undefined, m: number[] | undefined, r: V3, impulse: V3) {
  if (!body || body.asleep || !m) return;
  body.velocity = vec3.add(body.velocity, vec3.scale(impulse, body.invMass));
  body.spin = vec3.add(body.spin, inverseInertiaWorld(body, m, vec3.cross(r, impulse)));
}

function effectiveMass(c: Contact, ma: number[], mb: number[] | undefined, direction: V3): number {
  let k = invMassOf(c.a) + (c.b ? invMassOf(c.b) : 0);
  k += vec3.dot(direction, vec3.cross(inverseInertiaWorld(c.a, ma, vec3.cross(c.ra, direction)), c.ra));
  if (c.b && mb) k += vec3.dot(direction, vec3.cross(inverseInertiaWorld(c.b, mb, vec3.cross(c.rb, direction)), c.rb));
  return k;
}

/**
 * A world of rigid sphere clusters on a level floor, stepped forward in time,
 * for baking motion offline. Each step integrates gravity, finds sphere-floor
 * and sphere-sphere contacts, solves them with sequential impulses (Coulomb
 * friction, restitution above a threshold speed), moves the bodies
 * semi-implicitly, projects out any remaining overlap, and puts bodies that
 * have come to rest to sleep. Units are the caller's; time in seconds.
 */
export class SphereWorld {
  readonly bodies: SphereBody[] = [];
  readonly gravity: number;
  readonly floor: number;
  readonly sleep: Sleep;

  constructor({ gravity, floor, sleep }: { gravity: number; floor: number; sleep: Sleep }) {
    this.gravity = gravity;
    this.floor = floor;
    this.sleep = sleep;
  }

  add(body: SphereBody): SphereBody {
    this.bodies.push(body);
    return body;
  }

  /** Advances the world by `dt` seconds. */
  step(dt: number) {
    for (const body of this.bodies) if (!body.asleep) body.velocity[1] -= this.gravity * dt;

    const contacts = findContacts(this);
    // A fast enough hit wakes a sleeping body, which then takes part from the next step.
    for (const c of contacts)
      if (c.b?.asleep || c.a.asleep) {
        const approach = vec3.dot(vec3.sub(velocityAt(c.a, c.ra), velocityAt(c.b, c.rb)), c.normal);
        if (approach < -0.3) [c.a, c.b].forEach((body) => body && ((body.asleep = false), (body.stillFor = 0)));
      }

    const matrices = new Map(this.bodies.map((body) => [body, mat3.fromQuaternion(body.orientation)]));
    for (const c of contacts) {
      const approach = vec3.dot(vec3.sub(velocityAt(c.a, c.ra), velocityAt(c.b, c.rb)), c.normal);
      c.target = approach < -BOUNCE_ABOVE ? -c.restitution * approach : 0;
    }
    for (let iteration = 0; iteration < ITERATIONS; iteration++)
      for (const c of contacts) {
        const ma = matrices.get(c.a)!;
        const mb = c.b && matrices.get(c.b);
        const relative = vec3.sub(velocityAt(c.a, c.ra), velocityAt(c.b, c.rb));
        const kn = effectiveMass(c, ma, mb, c.normal);
        const total = Math.max(c.normalImpulse + (c.target - vec3.dot(relative, c.normal)) / kn, 0);
        const change = total - c.normalImpulse;
        c.normalImpulse = total;
        applyImpulse(c.a, ma, c.ra, vec3.scale(c.normal, change));
        applyImpulse(c.b, mb, c.rb, vec3.scale(c.normal, -change));

        const limit = c.friction * c.normalImpulse;
        c.tangents.forEach((tangent, k) => {
          const slide = vec3.dot(vec3.sub(velocityAt(c.a, c.ra), velocityAt(c.b, c.rb)), tangent);
          const kt = effectiveMass(c, ma, mb, tangent);
          const next = Math.min(Math.max(c.tangentImpulse[k] - slide / kt, -limit), limit);
          const delta = next - c.tangentImpulse[k];
          c.tangentImpulse[k] = next;
          applyImpulse(c.a, ma, c.ra, vec3.scale(tangent, delta));
          applyImpulse(c.b, mb, c.rb, vec3.scale(tangent, -delta));
        });
      }

    const touching = new Set(contacts.flatMap((c) => (c.b ? [] : [c.a])));
    for (const body of this.bodies) {
      if (body.asleep) continue;
      // Rolling resistance: a body on the floor loses spin to it.
      if (touching.has(body)) body.spin = vec3.scale(body.spin, 1 / (1 + body.surface.rollingDrag * dt));
      body.position = vec3.add(body.position, vec3.scale(body.velocity, dt));
      const [x, y, z, w] = body.orientation;
      const [sx, sy, sz] = body.spin;
      const turned: Q = [
        x + 0.5 * dt * (sx * w + sy * z - sz * y),
        y + 0.5 * dt * (sy * w + sz * x - sx * z),
        z + 0.5 * dt * (sz * w + sx * y - sy * x),
        w + 0.5 * dt * (-sx * x - sy * y - sz * z),
      ];
      const l = Math.hypot(...turned);
      body.orientation = [turned[0] / l, turned[1] / l, turned[2] / l, turned[3] / l];
    }

    // Push out what overlap is left: off the floor, and bodies apart by their masses.
    for (const body of this.bodies) {
      if (body.asleep) continue;
      const lowest = Math.min(...body.placed().map(({ centre, radius }) => centre[1] - radius));
      const sunk = this.floor - lowest;
      if (sunk > SLOP) body.position[1] += (sunk - SLOP) * PROJECT;
    }
    for (const c of contacts) {
      if (!c.b || c.depth <= SLOP) continue;
      const wa = invMassOf(c.a);
      const wb = invMassOf(c.b);
      if (wa + wb === 0) continue;
      const push = ((c.depth - SLOP) * PROJECT) / (wa + wb);
      c.a.position = vec3.add(c.a.position, vec3.scale(c.normal, push * wa));
      c.b.position = vec3.sub(c.b.position, vec3.scale(c.normal, push * wb));
    }

    for (const body of this.bodies) {
      if (body.asleep) continue;
      const still = vec3.length(body.velocity) < this.sleep.speed && vec3.length(body.spin) < this.sleep.spin;
      body.stillFor = still ? body.stillFor + dt : 0;
      if (body.stillFor > this.sleep.after) {
        body.asleep = true;
        body.velocity = [0, 0, 0];
        body.spin = [0, 0, 0];
      }
    }

  }
}
