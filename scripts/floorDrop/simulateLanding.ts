import { floorSceneLayout } from "@/site/floorScene/floorSceneLayout";
import { randomOrientation } from "@/ui/graphics/quaternion/randomOrientation";
import { seededRandom } from "@/ui/graphics/random/seededRandom";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";

import { jackBody } from "../physics/jackBody";
import { SphereBody } from "../physics/SphereBody";
import { SphereWorld } from "../physics/SphereWorld";
import { bakeConfig } from "./bakeConfig";
import type { Frame } from "./Frame";
import { jackBodySpheres } from "./jackBodySpheres";
import { Landing } from "./Landing";

/** A prime, so neighbouring jacks' seeds start unrelated runs. */
const SEED_STRIDE = 7919;

const frameOf = (body: SphereBody): Frame => ({ position: [...body.position], orientation: [...body.orientation] });

/**
 * Drops one jack alone onto the floor, from a start drawn from `seed`, and
 * simulates it until it comes to rest or `bakeConfig.settleBy` runs out.
 *
 * @param jack Which of `floorSceneLayout.jacks` it is for: it only varies the start.
 * @param seed Draws its height, turn, drift and spin.
 */
export function simulateLanding(jack: number, seed: number): Landing {
  const { start, rate, substeps, settleBy, sleep, contact } = bakeConfig;
  const { floor, gravity } = floorSceneLayout;
  const random = seededRandom(seed * SEED_STRIDE + jack);
  const body = new SphereBody(jackBodySpheres, 1, bakeConfig.surface, [0, floor + start.height + random() * start.spread, 0], randomOrientation(random));
  body.velocity = [(random() - 0.5) * start.sideways, -start.downward - random(), (random() - 0.5) * start.sideways];
  body.spin = [(random() - 0.5) * start.spin, (random() - 0.5) * start.spin, (random() - 0.5) * start.spin];
  const world = new SphereWorld({ gravity, floor, sleep });
  world.add(body);

  const frames = [frameOf(body)];
  let firstTouch: Vec3 | undefined;
  for (let time = 0; !body.asleep && time <= settleBy; time += 1 / rate) {
    for (let step = 0; step < substeps; step++) world.step(1 / (rate * substeps));
    frames.push(frameOf(body));
    if (!firstTouch && body.placed().some(({ centre, radius }) => centre[1] - radius < floor + contact.landing)) firstTouch = [...body.position];
  }
  const placed = body.placed();
  const endsDown = jackBody.ends.filter((end) => placed[end].centre[1] - placed[end].radius < floor + contact.resting).length;
  return new Landing(jack, seed, frames, body.asleep, firstTouch, endsDown);
}
