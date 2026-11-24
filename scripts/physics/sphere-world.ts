import { applyMat3 } from "@/ui/graphics/mat3/apply-mat3";
import { applyMat3Transposed } from "@/ui/graphics/mat3/apply-mat3-transposed";
import type { Mat3 } from "@/ui/graphics/mat3/mat3";
import type { Quat } from "@/ui/graphics/quaternion/quat";
import { toMat3 } from "@/ui/graphics/quaternion/to-mat3";
import { add } from "@/ui/graphics/vector/add";
import { cross } from "@/ui/graphics/vector/cross";
import { dot } from "@/ui/graphics/vector/dot";
import { magnitude } from "@/ui/graphics/vector/magnitude";
import { scale } from "@/ui/graphics/vector/scale";
import { subtract } from "@/ui/graphics/vector/subtract";
import type { Vec3 } from "@/ui/graphics/vector/vec3";
import { type Contact, findContacts } from "./find-contacts";
import type { SphereBody } from "./sphere-body";

/** Speeds below which a body counts as still, and how long it must stay so to sleep. */
type Sleep = { speed: number; spin: number; after: number };

const ITERATIONS = 24;
/** Approach speeds below this land dead rather than bouncing, so resting contacts don't buzz. */
const BOUNCE_ABOVE = 0.8;
/** Overlap left alone, and the share of the rest removed each step. */
const SLOP = 0.0004;
const PROJECT = 0.8;

const inverseInertiaWorld = (body: SphereBody, m: Mat3, v: Vec3): Vec3 =>
  body.asleep ? [0, 0, 0] : applyMat3(m, applyMat3(body.invInertia, applyMat3Transposed(m, v)));
const invMassOf = (body: SphereBody) => (body.asleep ? 0 : body.invMass);

function velocityAt(body: SphereBody | undefined, r: Vec3): Vec3 {
  if (!body) return [0, 0, 0];
  return add(body.velocity, cross(body.spin, r));
}

function applyImpulse(body: SphereBody | undefined, m: Mat3 | undefined, r: Vec3, impulse: Vec3) {
  if (!body || body.asleep || !m) return;
  body.velocity = add(body.velocity, scale(impulse, body.invMass));
  body.spin = add(body.spin, inverseInertiaWorld(body, m, cross(r, impulse)));
}

function effectiveMass(c: Contact, ma: Mat3, mb: Mat3 | undefined, direction: Vec3): number {
  let k = invMassOf(c.a) + (c.b ? invMassOf(c.b) : 0);
  k += dot(direction, cross(inverseInertiaWorld(c.a, ma, cross(c.ra, direction)), c.ra));
  if (c.b && mb) k += dot(direction, cross(inverseInertiaWorld(c.b, mb, cross(c.rb, direction)), c.rb));
  return k;
}

/** One pass of the impulse along a contact's normal: enough to stop it closing, or to bounce it back toward its target speed. Never pulls. */
function solveNormal(c: Contact, ma: Mat3, mb: Mat3 | undefined) {
  const relative = subtract(velocityAt(c.a, c.ra), velocityAt(c.b, c.rb));
  const kn = effectiveMass(c, ma, mb, c.normal);
  const total = Math.max(c.normalImpulse + (c.target - dot(relative, c.normal)) / kn, 0);
  const change = total - c.normalImpulse;
  c.normalImpulse = total;
  applyImpulse(c.a, ma, c.ra, scale(c.normal, change));
  applyImpulse(c.b, mb, c.rb, scale(c.normal, -change));
}

/** One pass of friction along each of a contact's tangents, up to the friction cone of its normal impulse (Coulomb). */
function solveFriction(c: Contact, ma: Mat3, mb: Mat3 | undefined) {
  const limit = c.friction * c.normalImpulse;
  c.tangents.forEach((tangent, k) => {
    const slide = dot(subtract(velocityAt(c.a, c.ra), velocityAt(c.b, c.rb)), tangent);
    const kt = effectiveMass(c, ma, mb, tangent);
    const next = Math.min(Math.max(c.tangentImpulse[k] - slide / kt, -limit), limit);
    const delta = next - c.tangentImpulse[k];
    c.tangentImpulse[k] = next;
    applyImpulse(c.a, ma, c.ra, scale(tangent, delta));
    applyImpulse(c.b, mb, c.rb, scale(tangent, -delta));
  });
}

/** `orientation` turned by `spin` (radians a second about each axis) for `dt` seconds, kept a unit quaternion. */
function turnedBy([x, y, z, w]: Quat, [sx, sy, sz]: Vec3, dt: number): Quat {
  const turned: Quat = [
    x + 0.5 * dt * (sx * w + sy * z - sz * y),
    y + 0.5 * dt * (sy * w + sz * x - sx * z),
    z + 0.5 * dt * (sz * w + sx * y - sy * x),
    w + 0.5 * dt * (-sx * x - sy * y - sz * z),
  ];
  const l = Math.hypot(...turned);
  return [turned[0] / l, turned[1] / l, turned[2] / l, turned[3] / l];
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
    this.applyGravity(dt);
    const contacts = findContacts(this);
    this.wakeOnImpact(contacts);
    this.solve(contacts);
    this.integrate(contacts, dt);
    this.separate(contacts);
    this.settle(dt);
  }

  private applyGravity(dt: number) {
    for (const body of this.bodies) if (!body.asleep) body.velocity = [body.velocity[0], body.velocity[1] - this.gravity * dt, body.velocity[2]];
  }

  /** A fast enough hit wakes a sleeping body, which then takes part from the next step. */
  private wakeOnImpact(contacts: ReadonlyArray<Contact>) {
    for (const c of contacts)
      if (c.b?.asleep || c.a.asleep) {
        const approach = dot(subtract(velocityAt(c.a, c.ra), velocityAt(c.b, c.rb)), c.normal);
        if (approach < -0.3) [c.a, c.b].forEach((body) => body && ((body.asleep = false), (body.stillFor = 0)));
      }
  }

  /** Sequential impulses: each contact pushed apart along its normal, then held by friction along its tangents, over and over. */
  private solve(contacts: ReadonlyArray<Contact>) {
    const matrices = new Map(this.bodies.map((body) => [body, toMat3(body.orientation)]));
    for (const c of contacts) {
      const approach = dot(subtract(velocityAt(c.a, c.ra), velocityAt(c.b, c.rb)), c.normal);
      c.target = approach < -BOUNCE_ABOVE ? -c.restitution * approach : 0;
    }
    for (let iteration = 0; iteration < ITERATIONS; iteration++)
      for (const c of contacts) {
        const ma = matrices.get(c.a)!;
        const mb = c.b && matrices.get(c.b);
        solveNormal(c, ma, mb);
        solveFriction(c, ma, mb);
      }
  }

  /** Moves and turns every awake body by its velocity and spin, semi-implicitly; one on the floor loses spin to rolling resistance. */
  private integrate(contacts: ReadonlyArray<Contact>, dt: number) {
    const touching = new Set(contacts.flatMap((c) => (c.b ? [] : [c.a])));
    for (const body of this.bodies) {
      if (body.asleep) continue;
      if (touching.has(body)) body.spin = scale(body.spin, 1 / (1 + body.surface.rollingDrag * dt));
      body.position = add(body.position, scale(body.velocity, dt));
      body.orientation = turnedBy(body.orientation, body.spin, dt);
    }
  }

  /** Pushes out what overlap is left: off the floor, and bodies apart by their masses. */
  private separate(contacts: ReadonlyArray<Contact>) {
    for (const body of this.bodies) {
      if (body.asleep) continue;
      const lowest = Math.min(...body.placed().map(({ centre, radius }) => centre[1] - radius));
      const sunk = this.floor - lowest;
      if (sunk > SLOP) body.position = [body.position[0], body.position[1] + (sunk - SLOP) * PROJECT, body.position[2]];
    }
    for (const c of contacts) {
      if (!c.b || c.depth <= SLOP) continue;
      const wa = invMassOf(c.a);
      const wb = invMassOf(c.b);
      if (wa + wb === 0) continue;
      const push = ((c.depth - SLOP) * PROJECT) / (wa + wb);
      c.a.position = add(c.a.position, scale(c.normal, push * wa));
      c.b.position = subtract(c.b.position, scale(c.normal, push * wb));
    }
  }

  /** Puts to sleep any body that has stayed slow for long enough. */
  private settle(dt: number) {
    for (const body of this.bodies) {
      if (body.asleep) continue;
      const still = magnitude(body.velocity) < this.sleep.speed && magnitude(body.spin) < this.sleep.spin;
      body.stillFor = still ? body.stillFor + dt : 0;
      if (body.stillFor > this.sleep.after) {
        body.asleep = true;
        body.velocity = [0, 0, 0];
        body.spin = [0, 0, 0];
      }
    }
  }
}
