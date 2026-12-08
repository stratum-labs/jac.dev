import { applyMat3 } from "@/ui/graphics/mat3/applyMat3";
import { applyMat3Transposed } from "@/ui/graphics/mat3/applyMat3Transposed";
import type { Mat3 } from "@/ui/graphics/mat3/Mat3";
import type { Quat } from "@/ui/graphics/quaternion/Quat";
import { toMat3 } from "@/ui/graphics/quaternion/toMat3";
import { add } from "@/ui/graphics/vector/add";
import { cross } from "@/ui/graphics/vector/cross";
import { dot } from "@/ui/graphics/vector/dot";
import { magnitude } from "@/ui/graphics/vector/magnitude";
import { scale } from "@/ui/graphics/vector/scale";
import { subtract } from "@/ui/graphics/vector/subtract";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";
import { type Contact, findContacts } from "./findContacts";
import type { SphereBody } from "./SphereBody";

/** Speeds below which a body counts as still, and how long it must stay so to sleep. */
type Sleep = { speed: number; spin: number; after: number };

const ITERATIONS = 24;
/** Approach speeds below this land dead rather than bouncing, so resting contacts don't buzz. */
const BOUNCE_ABOVE = 0.8;
/** Overlap left alone, and the share of the rest removed each step. */
const SLOP = 0.0004;
const PROJECT = 0.8;

/**
 * A world of rigid sphere clusters on a level floor, stepped forward in time,
 * for baking motion offline. Each step integrates gravity, finds sphere-floor
 * and sphere-sphere contacts, solves them with sequential impulses (Coulomb
 * friction, restitution above a threshold speed), moves the bodies
 * semi-implicitly, projects out any remaining overlap, and puts bodies that
 * have come to rest to sleep. Units are the caller's; time in seconds.
 */
export class SphereWorld {
  /** Every body in the world, in the order added. */
  readonly bodies: SphereBody[] = [];
  /** Downward acceleration, in units a second squared. */
  readonly gravity: number;
  /** The height of the level floor everything rests on. */
  readonly floor: number;
  /** When a body counts as at rest and is put to sleep. */
  readonly sleep: Sleep;

  /** @param options Gravity, the floor's height, and when a body is put to sleep. */
  constructor({ gravity, floor, sleep }: { gravity: number; floor: number; sleep: Sleep }) {
    this.gravity = gravity;
    this.floor = floor;
    this.sleep = sleep;
  }

  /** Puts `body` in the world, to move from the next `step`; hands it back for chaining. */
  add(body: SphereBody): SphereBody {
    this.bodies.push(body);
    return body;
  }

  /** Advances the world by `seconds`. */
  step(seconds: number) {
    this.applyGravity(seconds);
    const contacts = findContacts(this);
    this.wakeOnImpact(contacts);
    this.solve(contacts);
    this.integrate(contacts, seconds);
    this.separate(contacts);
    this.settle(seconds);
  }

  private applyGravity(seconds: number) {
    for (const body of this.bodies) if (!body.asleep) body.velocity = [body.velocity[0], body.velocity[1] - this.gravity * seconds, body.velocity[2]];
  }

  /** A fast enough hit wakes a sleeping body, which then takes part from the next step. */
  private wakeOnImpact(contacts: ReadonlyArray<Contact>) {
    for (const contact of contacts)
      if (contact.other?.asleep || contact.body.asleep) {
        const approach = dot(subtract(SphereWorld.velocityAt(contact.body, contact.bodyArm), SphereWorld.velocityAt(contact.other, contact.otherArm)), contact.normal);
        if (approach < -0.3) [contact.body, contact.other].forEach((body) => body && ((body.asleep = false), (body.stillFor = 0)));
      }
  }

  /** Sequential impulses: each contact pushed apart along its normal, then held by friction along its tangents, over and over. */
  private solve(contacts: ReadonlyArray<Contact>) {
    const matrices = new Map(this.bodies.map((body) => [body, toMat3(body.orientation)]));
    for (const contact of contacts) {
      const approach = dot(subtract(SphereWorld.velocityAt(contact.body, contact.bodyArm), SphereWorld.velocityAt(contact.other, contact.otherArm)), contact.normal);
      contact.targetSpeed = approach < -BOUNCE_ABOVE ? -contact.restitution * approach : 0;
    }
    for (let iteration = 0; iteration < ITERATIONS; iteration++)
      for (const contact of contacts) {
        const bodyRotation = matrices.get(contact.body)!;
        const otherRotation = contact.other && matrices.get(contact.other);
        SphereWorld.solveNormal(contact, bodyRotation, otherRotation);
        SphereWorld.solveFriction(contact, bodyRotation, otherRotation);
      }
  }

  /** Moves and turns every awake body by its velocity and spin, semi-implicitly; one on the floor loses spin to rolling resistance. */
  private integrate(contacts: ReadonlyArray<Contact>, seconds: number) {
    const touching = new Set(contacts.flatMap((contact) => (contact.other ? [] : [contact.body])));
    for (const body of this.bodies) {
      if (body.asleep) continue;
      if (touching.has(body)) body.spin = scale(body.spin, 1 / (1 + body.surface.rollingDrag * seconds));
      body.position = add(body.position, scale(body.velocity, seconds));
      body.orientation = SphereWorld.turnedBy(body.orientation, body.spin, seconds);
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
    for (const contact of contacts) {
      if (!contact.other || contact.depth <= SLOP) continue;
      const bodyInverseMass = SphereWorld.invMassOf(contact.body);
      const otherInverseMass = SphereWorld.invMassOf(contact.other);
      if (bodyInverseMass + otherInverseMass === 0) continue;
      const push = ((contact.depth - SLOP) * PROJECT) / (bodyInverseMass + otherInverseMass);
      contact.body.position = add(contact.body.position, scale(contact.normal, push * bodyInverseMass));
      contact.other.position = subtract(contact.other.position, scale(contact.normal, push * otherInverseMass));
    }
  }

  /** Puts to sleep any body that has stayed slow for long enough. */
  private settle(seconds: number) {
    for (const body of this.bodies) {
      if (body.asleep) continue;
      const still = magnitude(body.velocity) < this.sleep.speed && magnitude(body.spin) < this.sleep.spin;
      body.stillFor = still ? body.stillFor + seconds : 0;
      if (body.stillFor > this.sleep.after) {
        body.asleep = true;
        body.velocity = [0, 0, 0];
        body.spin = [0, 0, 0];
      }
    }
  }

  /**
   * How `twist`, a torque or angular impulse in world axes, changes `body`'s spin: its inverse inertia turned into the world by `rotation`. Nothing for a body asleep.
   */
  private static inverseInertiaWorld(body: SphereBody, rotation: Mat3, twist: Vec3): Vec3 {
    return body.asleep ? [0, 0, 0] : applyMat3(rotation, applyMat3(body.invInertia, applyMat3Transposed(rotation, twist)));
  }

  /** One over `body`'s mass, or 0 while it sleeps, so a sleeping body does not move. */
  private static invMassOf(body: SphereBody) {
    return (body.asleep ? 0 : body.invMass);
  }

  /**
   * How fast the point at `arm` from `body`'s centre is moving: its centre's velocity plus its spin. Still for the floor (no body).
   */
  private static velocityAt(body: SphereBody | undefined, arm: Vec3): Vec3 {
    if (!body) return [0, 0, 0];
    return add(body.velocity, cross(body.spin, arm));
  }

  /**
   * Gives `body` an `impulse` at the point at `arm` from its centre: a push to its velocity and a twist to its spin.
   */
  private static applyImpulse(body: SphereBody | undefined, rotation: Mat3 | undefined, arm: Vec3, impulse: Vec3) {
    if (!body || body.asleep || !rotation) return;
    body.velocity = add(body.velocity, scale(impulse, body.invMass));
    body.spin = add(body.spin, SphereWorld.inverseInertiaWorld(body, rotation, cross(arm, impulse)));
  }

  /**
   * How hard `contact` resists an impulse along `direction`: both bodies' inverse masses plus what their turning adds.
   */
  private static inverseEffectiveMass(contact: Contact, bodyRotation: Mat3, otherRotation: Mat3 | undefined, direction: Vec3): number {
    let inverseMass = SphereWorld.invMassOf(contact.body) + (contact.other ? SphereWorld.invMassOf(contact.other) : 0);
    inverseMass += dot(direction, cross(SphereWorld.inverseInertiaWorld(contact.body, bodyRotation, cross(contact.bodyArm, direction)), contact.bodyArm));
    if (contact.other && otherRotation) inverseMass += dot(direction, cross(SphereWorld.inverseInertiaWorld(contact.other, otherRotation, cross(contact.otherArm, direction)), contact.otherArm));
    return inverseMass;
  }

  /** One pass of the impulse along a contact's normal: enough to stop it closing, or to bounce it back toward its target speed. Never pulls. */
  private static solveNormal(contact: Contact, bodyRotation: Mat3, otherRotation: Mat3 | undefined) {
    const relative = subtract(SphereWorld.velocityAt(contact.body, contact.bodyArm), SphereWorld.velocityAt(contact.other, contact.otherArm));
    const normalInverseMass = SphereWorld.inverseEffectiveMass(contact, bodyRotation, otherRotation, contact.normal);
    const total = Math.max(contact.normalImpulse + (contact.targetSpeed - dot(relative, contact.normal)) / normalInverseMass, 0);
    const change = total - contact.normalImpulse;
    contact.normalImpulse = total;
    SphereWorld.applyImpulse(contact.body, bodyRotation, contact.bodyArm, scale(contact.normal, change));
    SphereWorld.applyImpulse(contact.other, otherRotation, contact.otherArm, scale(contact.normal, -change));
  }

  /** One pass of friction along each of a contact's tangents, up to the friction cone of its normal impulse (Coulomb). */
  private static solveFriction(contact: Contact, bodyRotation: Mat3, otherRotation: Mat3 | undefined) {
    const limit = contact.friction * contact.normalImpulse;
    contact.tangents.forEach((tangent, axis) => {
      const slide = dot(subtract(SphereWorld.velocityAt(contact.body, contact.bodyArm), SphereWorld.velocityAt(contact.other, contact.otherArm)), tangent);
      const tangentInverseMass = SphereWorld.inverseEffectiveMass(contact, bodyRotation, otherRotation, tangent);
      const next = Math.min(Math.max(contact.tangentImpulse[axis] - slide / tangentInverseMass, -limit), limit);
      const delta = next - contact.tangentImpulse[axis];
      contact.tangentImpulse[axis] = next;
      SphereWorld.applyImpulse(contact.body, bodyRotation, contact.bodyArm, scale(tangent, delta));
      SphereWorld.applyImpulse(contact.other, otherRotation, contact.otherArm, scale(tangent, -delta));
    });
  }

  /** `orientation` turned by `spin` (radians a second about each axis) for `seconds`, kept a unit quaternion. */
  private static turnedBy([x, y, z, w]: Quat, [spinX, spinY, spinZ]: Vec3, seconds: number): Quat {
    const turned: Quat = [
      x + 0.5 * seconds * (spinX * w + spinY * z - spinZ * y),
      y + 0.5 * seconds * (spinY * w + spinZ * x - spinX * z),
      z + 0.5 * seconds * (spinZ * w + spinX * y - spinY * x),
      w + 0.5 * seconds * (-spinX * x - spinY * y - spinZ * z),
    ];
    const length = Math.hypot(...turned);
    return [turned[0] / length, turned[1] / length, turned[2] / length, turned[3] / length];
  }
}
