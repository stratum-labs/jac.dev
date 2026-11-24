import {
  type Footprint,
  type Knock,
  shovable,
} from "@/marketing/models/scenes/desk/shovable";
import { fingertipSlide } from "@/marketing/models/scenes/desk/fingertip-slide";
import type { Move, Placed, SceneClock } from "@/marketing/models/scenes/scene-clock";
import { axisAngle } from "@/ui/graphics/quaternion/axis-angle";
import { multiply } from "@/ui/graphics/quaternion/multiply";
import type {
  PiecePull,
  PullPoints,
  StageBleed,
  StageView,
} from "@/ui/graphics/solid-stage/stage-types";
import { toFrame } from "@/ui/graphics/solid-stage/camera/to-frame";

/**
 * How far each sticker reaches from its middle, each way, for knocking into
 * another; and the camera, frame and spill past it that a sticker is kept
 * in sight of as it slides.
 */
export type SlidingOptions = {
  reach: number;
  view: StageView;
  aspect: number;
  bleed?: StageBleed;
};

/** Steps of halving the way back toward the last place in sight, for a slide that would leave it. */
const BACK_OFF = 8;

/** Nudged by another sticker sliding into it, a sticker slides too: no jump, barely a rock. */
const NUDGED: Knock = { hop: 0, rock: 0.04 };
const AWAY: Footprint = { x: 1e3, z: 1e3, yaw: 0, half: [0, 0] };

/**
 * Stickers lying at `spots` that a fingertip slides about the desk: pressed
 * flat, the spot pressed stays under the finger and the sticker swings round
 * it as it goes, nudging aside any it runs into. `lies` is how each one lies
 * until it is slid, to hand its clock once it is down; `slide` is the pull
 * that slides it, on the scene's clock.
 */
export function slidingStickers(
  spots: ReadonlyArray<Placed>,
  { reach, view, aspect, bleed }: SlidingOptions,
) {
  // In sight: every edge of the sticker within the canvas, halfway into any
  // spill past the frame, where it is still more there than faded.
  const spill = bleed ?? { left: 0, right: 0, top: 0, bottom: 0 };
  const inSight = ([x, z]: readonly [number, number]) =>
    [
      [x - reach, z],
      [x + reach, z],
      [x, z - reach],
      [x, z + reach],
    ].every(([px, pz]) => {
      const [fx, fy] = toFrame(view, aspect, [px, 0, pz]);
      return (
        fx > -1 - spill.left &&
        fx < 1 + spill.right &&
        fy > -1 - spill.bottom &&
        fy < 1 + spill.top
      );
    });
  // The sticker last slid, where its middle is and how far it has turned: it nudges every other one.
  let held = -1;
  let middle: readonly [number, number] = [0, 0];
  let turned = 0;
  const pusher = (self: number) => (): Footprint =>
    held >= 0 && held !== self
      ? { x: middle[0], z: middle[1], yaw: turned, half: [reach, reach] }
      : AWAY;
  const lying = spots.map((spot, i) =>
    shovable(spot, pusher(i), reach, NUDGED),
  );

  let finger: PullPoints["from"] = [0, 0];
  let pressed: PullPoints["from"] | undefined;
  const slide =
    (clock: SceneClock, i: number): PiecePull =>
    (_across, _down, floor) => {
      if (!floor) return;
      const now = clock.now;
      if (held !== i || floor.from !== pressed) {
        // Whatever was slid before lies where it was left, to be nudged in turn.
        if (held >= 0 && held !== i) {
          const left = held;
          lying[left] = shovable(
            lying[left].rest(),
            pusher(left),
            reach,
            NUDGED,
          );
          clock.change(left, now, () => lying[left].move);
        }
        if (held !== i) {
          held = i;
          const from = clock.placed(i, now);
          middle = [from.position[0], from.position[2]];
          turned = 0;
          const at = (): Placed => ({
            ...from,
            position: [middle[0], from.position[1], middle[1]],
            quaternion: multiply(axisAngle([0, 1, 0], turned), from.quaternion),
          });
          lying[i] = { move: at, rest: at };
          clock.change(i, now, () => at);
        }
        pressed = floor.from;
        finger = floor.from;
      }
      // As far toward the pointer as keeps the sticker in sight: it stops
      // against the edge. One that starts past it is free to come back in.
      let to: PullPoints["at"] = floor.at;
      let step = fingertipSlide(middle, finger, to);
      if (inSight(middle)) {
        for (
          let tries = 0;
          tries < BACK_OFF && !inSight(step.middle);
          tries++
        ) {
          to = [(finger[0] + to[0]) / 2, (finger[1] + to[1]) / 2];
          step = fingertipSlide(middle, finger, to);
        }
        if (!inSight(step.middle)) return;
      }
      middle = step.middle;
      turned += step.turn;
      finger = to;
    };

  return { lies: (i: number): Move => lying[i].move, slide };
}
