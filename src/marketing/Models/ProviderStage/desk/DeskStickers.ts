import { fingertipSlide } from "@/marketing/Models/ProviderStage/desk/fingertipSlide";
import { type Footprint, type Knock, ShovedSticker } from "@/marketing/Models/ProviderStage/desk/ShovedSticker";
import { type Move, type ScenePose, SceneClock } from "@/marketing/Models/ProviderStage/SceneClock";
import { pressedFlat } from "@/marketing/Models/ProviderStage/stickers/pressedFlat";
import { toFrame } from "@/ui/graphics/SolidStage/camera/toFrame";
import type { PiecePull, StageBleed, StageView } from "@/ui/graphics/SolidStage/stageTypes";
import { axisAngle } from "@/ui/graphics/quaternion/axisAngle";
import { multiply } from "@/ui/graphics/quaternion/multiply";

type Point = readonly [x: number, z: number];

/** A lying sticker's motion: where it is at a moment, and where it lies once still. */
type Lying = { move: Move; rest: () => ScenePose };

/**
 * How far each sticker reaches from its middle, each way, for knocking into
 * another; and the camera, frame and spill past it that a sticker is kept
 * in sight of as it slides.
 */
export type DeskStickersOptions = { reach: number; view: StageView; aspect: number; bleed?: StageBleed };

/** Steps of halving the way back toward the last place in sight, for a slide that would leave it. */
const BACK_OFF = 8;

/** Nudged by another sticker sliding into it, a sticker slides too: no jump, barely a rock. */
const NUDGED: Knock = { hop: 0, rock: 0.04 };

/**
 * The stickers lying about the desk, and the fingertip that slides them.
 * Pressed flat, a slid sticker keeps the spot pressed under the finger and
 * swings round it as it goes, nudging aside any it runs into; it stops at
 * the edge of sight. `clock` says where every sticker is at any moment.
 */
export class DeskStickers {
  /** Where every sticker is at any moment: each one's current move, replaced as it is slid or nudged. */
  readonly clock: SceneClock;
  private readonly lying: Lying[];
  /** The sticker the finger last slid, which nudges every other one. */
  private held: number | undefined;
  /** The held sticker's middle and how far it has turned since it was picked up. */
  private middle: Point = [0, 0];
  private turned = 0;
  /** Where the finger is, and where it pressed to start the current drag. */
  private finger: Point = [0, 0];
  private pressedAt: Point | undefined;

  /**
   * @param spots Where each sticker lies to begin with.
   */
  constructor(
    spots: ReadonlyArray<ScenePose>,
    private readonly options: DeskStickersOptions,
  ) {
    this.lying = spots.map((spot, i) => new ShovedSticker(spot, this.pusherOf(i), options.reach, NUDGED));
    this.clock = new SceneClock(this.lying.map((sticker) => sticker.move));
  }

  /** The stage's drag handler for sticker `i`: a press picks it up, and moving slides it. */
  pullFor(i: number): PiecePull {
    return (_across, _down, floor) => {
      if (!floor) return;
      if (this.held !== i || floor.from !== this.pressedAt) this.press(i, floor.from);
      this.drag(floor.at);
    };
  }

  /** Presses sticker `i` flat once, at `now`, springing back over `takes` seconds: as a finger taps it. */
  pressDown(i: number, now: number, takes: number) {
    const lies = this.clock.moveOf(i);
    this.clock.change(i, now, () => pressedFlat(lies, now, takes));
    this.clock.change(i, now + takes, () => lies);
  }

  /** A new drag on sticker `i`, pressed at `from`: the one slid before is let go, to be nudged in turn. */
  private press(i: number, from: Point) {
    const now = this.clock.now;
    if (this.held !== undefined && this.held !== i) this.letGo(this.held, now);
    if (this.held !== i) this.pickUp(i, now);
    this.pressedAt = from;
    this.finger = from;
  }

  /** Leaves sticker `i` lying where it was slid to, to be shoved like any other. */
  private letGo(i: number, now: number) {
    const left = new ShovedSticker(this.lying[i].rest(), this.pusherOf(i), this.options.reach, NUDGED);
    this.lying[i] = left;
    this.clock.change(i, now, () => left.move);
  }

  /** Makes sticker `i` follow the finger from where it is at `now`. */
  private pickUp(i: number, now: number) {
    this.held = i;
    const from = this.clock.placed(i, now);
    this.middle = [from.position[0], from.position[2]];
    this.turned = 0;
    const held = (): ScenePose => ({
      ...from,
      position: [this.middle[0], from.position[1], this.middle[1]],
      quaternion: multiply(axisAngle([0, 1, 0], this.turned), from.quaternion),
    });
    this.lying[i] = { move: held, rest: held };
    this.clock.change(i, now, () => held);
  }

  /** Slides the held sticker as far toward `to` as keeps it in sight: it stops against the edge. One that starts past it is free to come back in. */
  private drag(to: Point) {
    let step = fingertipSlide(this.middle, this.finger, to);
    if (this.inSight(this.middle)) {
      for (let tries = 0; tries < BACK_OFF && !this.inSight(step.middle); tries++) {
        to = [(this.finger[0] + to[0]) / 2, (this.finger[1] + to[1]) / 2];
        step = fingertipSlide(this.middle, this.finger, to);
      }
      if (!this.inSight(step.middle)) return;
    }
    this.middle = step.middle;
    this.turned += step.turn;
    this.finger = to;
  }

  /** What shoves sticker `i`: the held sticker, unless it is `i` itself or none is held. */
  private pusherOf(i: number): () => Footprint | undefined {
    return () =>
      this.held !== undefined && this.held !== i
        ? { x: this.middle[0], z: this.middle[1], yaw: this.turned, half: [this.options.reach, this.options.reach] }
        : undefined;
  }

  /** Whether a sticker with its middle at `point` is in sight: every edge within the canvas, halfway into any spill past the frame, where it is still more there than faded. */
  private inSight([x, z]: Point): boolean {
    const { reach, view, aspect, bleed } = this.options;
    const spill = bleed ?? { left: 0, right: 0, top: 0, bottom: 0 };
    const edges: Point[] = [[x - reach, z], [x + reach, z], [x, z - reach], [x, z + reach]];
    return edges.every(([edgeX, edgeZ]) => {
      const [frameX, frameY] = toFrame(view, aspect, [edgeX, 0, edgeZ]);
      return frameX > -1 - spill.left && frameX < 1 + spill.right && frameY > -1 - spill.bottom && frameY < 1 + spill.top;
    });
  }
}
