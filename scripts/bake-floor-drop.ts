import { writeFileSync } from "node:fs";

import { floorSceneBallRoll } from "@/site/floor-scene/floor-scene-ball-roll";
import { floorSceneLayout } from "@/site/floor-scene/floor-scene-layout";
import { jackMarkResting } from "@/site/mark/jack-mark-resting";
import { jackMarkSolid } from "@/site/mark/jack-mark-solid";
import { frameTop } from "@/ui/graphics/solid-stage/camera/frame-top";

import { jackBody } from "./physics/jack-body";
import { randomOrientation } from "./physics/random-orientation";
import { seededRandom } from "./physics/seeded-random";
import type { Q } from "./physics/mat3";
import { SphereBody } from "./physics/sphere-body";
import { SphereWorld } from "./physics/sphere-world";
import type { V3 } from "./physics/vec3";

const OUT = new URL("../src/site/floor-scene/floor-drop.ts", import.meta.url).pathname;

const { floor: FLOOR, jackSize: SIZE, jacks, ball, gravity: GRAVITY, view, bleed } = floorSceneLayout;
const RATE = 60;
const SUBSTEPS = 8;
const SETTLE_BY = 3;
/** Let go one after another, the two behind first: seconds after the scene starts. */
const RELEASE: Record<number, number> = { 1: 0.5, 2: 0.8, 0: 1.1 };
/** How far a jack may tumble on from where it first lands: further looks thrown, not dropped. */
const MAX_TRAVEL = 1.3;
/** Room kept between a falling jack and anything else. */
const CLEAR = 0.03;
const plastic = { restitution: 0.3, friction: 0.55, rollingDrag: 3 };
const BALLS = jackBody.balls(SIZE);

const mul = ([ax, ay, az, aw]: Q, [bx, by, bz, bw]: Q): Q => [
  aw * bx + ax * bw + ay * bz - az * by,
  aw * by - ax * bz + ay * bw + az * bx,
  aw * bz + ax * by - ay * bx + az * bw,
  aw * bw - ax * bx - ay * by - az * bz,
];
const inverse = ([x, y, z, w]: Q): Q => [-x, -y, -z, w];
const axisAngle = ([x, y, z]: V3, angle: number): Q => {
  const s = Math.sin(angle / 2);
  return [x * s, y * s, z * s, Math.cos(angle / 2)];
};
const rotate = (q: Q, [x, y, z]: V3): V3 => {
  const [rx, ry, rz] = mul(mul(q, [x, y, z, 0]), inverse(q));
  return [rx, ry, rz];
};
function fromMatrix(m: readonly number[]): Q {
  const [a, b, c, d, e, f, g, h, i] = m;
  const w = Math.sqrt(Math.max(0, 1 + a + e + i)) / 2;
  const x = Math.sqrt(Math.max(0, 1 + a - e - i)) / 2;
  const y = Math.sqrt(Math.max(0, 1 - a + e - i)) / 2;
  const z = Math.sqrt(Math.max(0, 1 - a - e + i)) / 2;
  return [Math.sign(h - f) * x, Math.sign(c - g) * y, Math.sign(d - b) * z, w];
}

/**
 * The jack's own turns onto itself: a quarter turn about its point axis, and a
 * half turn about one ball arm, which swaps its two points.
 */
const armAxis: V3 = [Math.cos(jackMarkSolid.arms.tilt), Math.sin(jackMarkSolid.arms.tilt), 0];
const symmetries: Q[] = [0, 1, 2, 3].flatMap((k) => {
  const quarter = axisAngle([0, 0, 1], (k * Math.PI) / 2);
  return [quarter, mul(quarter, axisAngle(armAxis, Math.PI))];
});

const restingTurn = fromMatrix(jackMarkResting.rotation);
const restHeight = FLOOR + jackMarkResting.lift * SIZE;

type Frame = { position: V3; orientation: Q };
type Drop = { seed: number; frames: Frame[] };

/**
 * Simulates one jack falling alone and, if the fall is usable, moves it to
 * land on its place in the scene. A level floor under vertical gravity looks
 * the same after any turn about the vertical or slide across it, so a fall
 * turned and slid as a whole until its resting pose meets the scene's is
 * still a true fall. Every way a jack can rest on three ends is one pose
 * turned by the jack's own symmetry, so any landing can be matched.
 *
 * @param index Which of `floorSceneLayout.jacks` it lands as.
 * @param seed Seeds its random starting turn, speed and spin, so a seed always gives the same fall.
 * @returns The fall frame by frame at `RATE`, or undefined if it settles too late, lands
 *   other than on three ends, tumbles too far, rests unlike the scene's jacks, starts in
 *   view, or touches the waiting ball.
 */
function drop(index: number, seed: number): Drop | undefined {
  const target = jacks[index];
  const rand = seededRandom(seed * 7919 + index);
  const body = new SphereBody(BALLS, 1, plastic, [0, FLOOR + 4.9 + rand() * 0.6, 0], randomOrientation(rand));
  body.velocity = [(rand() - 0.5) * 0.8, -0.5 - rand(), (rand() - 0.5) * 0.8];
  body.spin = [(rand() - 0.5) * 8, (rand() - 0.5) * 8, (rand() - 0.5) * 8];
  const world = new SphereWorld({ gravity: GRAVITY, floor: FLOOR, sleep: { speed: 0.04, spin: 0.12, after: 0.3 } });
  world.add(body);
  const frames: Frame[] = [{ position: [...body.position], orientation: [...body.orientation] }];
  let landedAt: V3 | undefined;
  for (let time = 0; !body.asleep; time += 1 / RATE) {
    if (time > SETTLE_BY) return undefined;
    for (let s = 0; s < SUBSTEPS; s++) world.step(1 / (RATE * SUBSTEPS));
    frames.push({ position: [...body.position], orientation: [...body.orientation] });
    if (!landedAt && body.placed().some(({ centre, radius }) => centre[1] - radius < FLOOR + 0.002)) landedAt = [...body.position];
  }
  const placed = body.placed();
  const down = jackBody.ends.filter((e) => placed[e].centre[1] - placed[e].radius < FLOOR + 0.004).length;
  if (down !== 3) return undefined;
  const end = frames[frames.length - 1];
  if (Math.hypot(end.position[0] - landedAt![0], end.position[2] - landedAt![2]) > MAX_TRAVEL) return undefined;

  // The turn about the vertical that brings its rest onto the target's, by whichever of its symmetries fits.
  const want = mul(axisAngle([0, 1, 0], target.yaw), restingTurn);
  const turns = symmetries.map((s) => mul(mul(want, s), inverse(end.orientation)));
  const level = turns.map(([x, , z]) => Math.hypot(x, z));
  const best = level.indexOf(Math.min(...level));
  if (level[best] > 0.01) return undefined;
  const [, y, , w] = turns[best];
  const yaw = axisAngle([0, 1, 0], 2 * Math.atan2(y, w));

  // Turn and slide the whole fall so it ends on the target; close any overlap the solver left with the floor.
  const goal: V3 = [target.x, restHeight, target.z];
  const moved = frames.map(({ position, orientation }): Frame => {
    const offset = rotate(yaw, [position[0] - end.position[0], position[1] - end.position[1], position[2] - end.position[2]]);
    const frame: Frame = { position: [goal[0] + offset[0], goal[1] + offset[1], goal[2] + offset[2]], orientation: mul(yaw, orientation) };
    const lowest = Math.min(...spheres(frame).map(({ centre, radius }) => centre[1] - radius));
    if (lowest < FLOOR) frame.position[1] += FLOOR - lowest;
    return frame;
  });

  // It starts out of sight above the canvas, which reaches past the frame.
  if (spheres(moved[0]).some(({ centre, radius }) => centre[1] - radius < frameTop(view, centre[0], centre[2], bleed.top) + 0.1)) return undefined;
  // It never touches the ball waiting on the floor.
  const ballCentre: V3 = [ball.x, FLOOR + ball.radius, ball.z];
  for (const frame of moved)
    for (const { centre, radius } of spheres(frame))
      if (Math.hypot(centre[0] - ballCentre[0], centre[1] - ballCentre[1], centre[2] - ballCentre[2]) < radius + ball.radius + CLEAR) return undefined;
  return { seed, frames: moved };
}

/** Where a jack's spheres are in `frame`. */
function spheres({ position, orientation }: Frame) {
  return new SphereBody(BALLS, 1, plastic, position, orientation).placed();
}

/** The pose `drop` has its jack in `time` seconds into the scene: waiting at its first frame, falling, then at rest. */
const at = (index: number, frames: Frame[], time: number) => frames[Math.min(frames.length - 1, Math.max(0, Math.round((time - RELEASE[index]) * RATE)))];

function touches(a: { index: number; frames: Frame[] }, b: { index: number; frames: Frame[] }): boolean {
  const last = Math.max(RELEASE[a.index] + a.frames.length / RATE, RELEASE[b.index] + b.frames.length / RATE);
  for (let time = 0; time <= last; time += 1 / RATE) {
    const sa = spheres(at(a.index, a.frames, time));
    const sb = spheres(at(b.index, b.frames, time));
    for (const p of sa)
      for (const q of sb)
        if (Math.hypot(p.centre[0] - q.centre[0], p.centre[1] - q.centre[1], p.centre[2] - q.centre[2]) < p.radius + q.radius + CLEAR) return true;
  }
  return false;
}

/** When a jack's fall first comes into sight below the top of the canvas (seconds in). */
const seenAt = (index: number, frames: Frame[]) =>
  RELEASE[index] + frames.findIndex((frame) => spheres(frame).some(({ centre, radius }) => centre[1] - radius < frameTop(view, centre[0], centre[2], bleed.top))) / RATE;

/**
 * Whether a jack's fall touches the ball rolling in: the ball sets off as the
 * scene opens, `opens` seconds in, slowing steadily to rest.
 */
function hitsRollingBall(index: number, frames: Frame[], opens: number): boolean {
  const { from, duration } = floorSceneBallRoll;
  const distance = from - ball.x;
  for (let time = opens; time <= RELEASE[index] + frames.length / RATE; time += 1 / RATE) {
    const t = Math.min(time - opens, duration);
    const x = from - (2 * distance * t) / duration + (distance * t * t) / (duration * duration);
    for (const { centre, radius } of spheres(at(index, frames, time)))
      if (Math.hypot(centre[0] - x, centre[1] - (FLOOR + ball.radius), centre[2] - ball.z) < radius + ball.radius + CLEAR) return true;
  }
  return false;
}

/**
 * Each jack falls on its own, which is exact only while no jack touches
 * another or the ball, so the bake keeps only drops that touch nothing. The
 * two behind fall first, then the one in front; each takes the first drop
 * that touches nothing. A set whose falls cross the ball's roll is tried again
 * without the drop that hit it.
 */
const banned = new Set<string>();
let chosen: { index: number; frames: Frame[]; seed: number }[] = [];
for (;;) {
  chosen = [];
  for (const index of [1, 2, 0]) {
    let found: Drop | undefined;
    for (let seed = 1; seed <= 4000 && !found; seed++) {
      if (banned.has(`${index}:${seed}`)) continue;
      const result = drop(index, seed);
      if (result && !chosen.some((other) => touches({ index, frames: result.frames }, other))) found = result;
    }
    if (!found) throw new Error(`No drop for jack ${index} touches nothing`);
    chosen.push({ index, frames: found.frames, seed: found.seed });
  }
  const opens = Math.min(...chosen.map(({ index, frames }) => seenAt(index, frames)));
  const hit = chosen.find(({ index, frames }) => hitsRollingBall(index, frames, opens));
  if (!hit) break;
  banned.add(`${hit.index}:${hit.seed}`);
}

const round = (n: number) => Math.round(n * 1e4) / 1e4;
const byJack = [0, 1, 2].map((index) => chosen.find((c) => c.index === index)!);
/**
 * When each jack first comes into sight, falling past the top of the canvas
 * (seconds in): the scene opens as the first does, and each casts its shadow from then.
 */
const seen = byJack.map(({ index, frames }) => seenAt(index, frames));
const source = `/**
 * Generated by scripts/bake-floor-drop.ts: do not edit by hand.
 * The floor scene's jacks dropped from above, simulated as rigid bodies, each
 * coming to rest exactly where the scene lays it.
 */

import type { BakedTrack } from "@/ui/graphics/solid-stage/motion/sample-track";

/**
 * Each jack's fall in the order of floorSceneLayout.jacks, when each is let
 * go and when it first comes into sight below the top of the canvas (seconds in).
 */
export const floorDrop: { releases: ReadonlyArray<number>; seen: ReadonlyArray<number>; tracks: ReadonlyArray<BakedTrack> } = {
  releases: [${byJack.map((c) => RELEASE[c.index]).join(", ")}],
  seen: [${seen.map(round).join(", ")}],
  tracks: [
${byJack.map((c) => `    // Seed ${c.seed}.\n    { rate: ${RATE}, frames: [${c.frames.flatMap(({ position, orientation }) => [...position, ...orientation]).map(round).join(", ")}] },`).join("\n")}
  ],
};
`;
writeFileSync(OUT, source);
