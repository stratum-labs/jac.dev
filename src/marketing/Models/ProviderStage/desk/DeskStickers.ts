import { fingertipSlide } from "@/marketing/Models/ProviderStage/desk/fingertipSlide";
import { type Footprint, type Knock, ShovedSticker } from "@/marketing/Models/ProviderStage/desk/ShovedSticker";
import { type Move, type ScenePose, SceneClock } from "@/marketing/Models/ProviderStage/SceneClock";
import { pressedFlat } from "@/marketing/Models/ProviderStage/stickers/pressedFlat";
import { stickerSize } from "@/marketing/Models/ProviderStage/stickers/stickerSize";
import { toFrame } from "@/ui/graphics/SolidStage/camera/toFrame";
import type { PiecePull, StageBleed, StageView } from "@/ui/graphics/SolidStage/stageTypes";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";
import { axisAngle } from "@/ui/graphics/quaternion/axisAngle";
import { multiply } from "@/ui/graphics/quaternion/multiply";
import { slerp } from "@/ui/graphics/quaternion/slerp";

type Point = readonly [x: number, z: number];

/** A lying sticker's motion: where it is at a moment, and where it lies once still. */
type Lying = { move: Move; rest: () => ScenePose };

/**
 * How far each sticker reaches from its middle, each way, for knocking into
 * another; and the camera, frame and spill past it that a sticker is kept
 * in sight of as it slides.
 */
export type DeskStickersOptions = { reach: number; view: StageView; aspect: number; bleed?: StageBleed };

/** Halvings of a slide that would leave sight, to find how far it goes before the edge: to within a thousandth of the slide. */
const EDGE_SEARCH = 10;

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
  /** How far each sticker reaches from its middle, each way: changed as the desk is laid out anew at another size. */
  private reach: number;

  /**
   * @param spots Where each sticker lies to begin with.
   */
  constructor(
    spots: ReadonlyArray<ScenePose>,
    private readonly options: DeskStickersOptions,
  ) {
    this.reach = options.reach;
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
    this.clock.interlude(i, now, now + takes, (lies) => pressedFlat(lies, now, takes));
  }

  /**
   * Lays the desk out anew: every sticker slides from where it is at `now` to
   * its new spot over `takes` seconds, then lies there to be slid and nudged
   * as before. Any sticker being slid is let go.
   * @param spots Where each sticker is to lie, at its new size.
   * @param reach How far each sticker reaches from its middle at that size.
   */
  relay(spots: ReadonlyArray<ScenePose>, reach: number, now: number, takes: number) {
    this.held = undefined;
    this.pressedAt = undefined;
    this.reach = reach;
    spots.forEach((spot, i) => {
      const lying = new ShovedSticker(spot, this.pusherOf(i), reach, NUDGED);
      this.lying[i] = lying;
      this.clock.change(i, now, (from) => DeskStickers.slideTo(from, lying, now, takes));
    });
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
    const left = new ShovedSticker(this.lying[i].rest(), this.pusherOf(i), this.reach, NUDGED);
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

  /**
   * Slides the held sticker toward `to`, kept in sight: stopped by an edge, it
   * glides along it, the finger slipping on it by as much as the edge holds it
   * back. One that starts past the edge is free to come back in.
   */
  private drag(to: Point) {
    const step = fingertipSlide(this.middle, this.finger, to);
    const middle = this.inSight(this.middle) ? this.keptInSight(step.middle) : step.middle;
    this.finger = [to[0] + middle[0] - step.middle[0], to[1] + middle[1] - step.middle[1]];
    this.middle = middle;
    this.turned += step.turn;
  }

  /** The nearest the held sticker's middle can come to `wanted` and stay in sight: across, then toward or away from the camera, then across again where the edge slants. */
  private keptInSight(wanted: Point): Point {
    const across = this.farthestInSight(this.middle, [wanted[0], this.middle[1]]);
    const deep = this.farthestInSight(across, [across[0], wanted[1]]);
    return this.farthestInSight(deep, [wanted[0], deep[1]]);
  }

  /** The farthest a sticker's middle in sight at `from` can go toward `to` and stay in sight. */
  private farthestInSight(from: Point, to: Point): Point {
    const along = (share: number): Point => [from[0] + (to[0] - from[0]) * share, from[1] + (to[1] - from[1]) * share];
    if (this.inSight(to)) return to;
    let [reached, blocked] = [0, 1];
    for (let halving = 0; halving < EDGE_SEARCH; halving++) {
      const share = (reached + blocked) / 2;
      if (this.inSight(along(share))) reached = share;
      else blocked = share;
    }
    return along(reached);
  }

  /** What shoves sticker `i`: the held sticker, unless it is `i` itself or none is held. */
  private pusherOf(i: number): () => Footprint | undefined {
    return () =>
      this.held !== undefined && this.held !== i
        ? { x: this.middle[0], z: this.middle[1], yaw: this.turned, half: [this.reach, this.reach] }
        : undefined;
  }

  /** Whether a sticker with its middle at `point` is in sight: every edge within the canvas, halfway into any spill past the frame, where it is still more there than faded. */
  private inSight([x, z]: Point): boolean {
    const { view, aspect, bleed } = this.options;
    const reach = this.reach;
    const spill = bleed ?? { left: 0, right: 0, top: 0, bottom: 0 };
    const edges: Point[] = [[x - reach, z], [x + reach, z], [x, z - reach], [x, z + reach]];
    return edges.every(([edgeX, edgeZ]) => {
      const [frameX, frameY] = toFrame(view, aspect, [edgeX, 0, edgeZ]);
      return frameX > -1 - spill.left && frameX < 1 + spill.right && frameY > -1 - spill.bottom && frameY < 1 + spill.top;
    });
  }

  /** A sticker sliding from `from` to where `lying` lies, easing in and out over `takes` seconds from `start`, its size changing as it goes; then lying there. */
  private static slideTo(from: ScenePose, lying: Lying, start: number, takes: number): Move {
    const to = lying.rest();
    return (time) => {
      const share = takes > 0 ? (time - start) / takes : 1;
      if (share >= 1) return lying.move(time);
      const eased = share <= 0 ? 0 : share * share * (3 - 2 * share);
      const between = (a: Vec3, b: Vec3): Vec3 => [a[0] + (b[0] - a[0]) * eased, a[1] + (b[1] - a[1]) * eased, a[2] + (b[2] - a[2]) * eased];
      const [fromScale, toScale] = [from.scale ?? stickerSize.pressed, to.scale ?? stickerSize.pressed];
      return { position: between(from.position, to.position), quaternion: slerp(from.quaternion, to.quaternion, eased), scale: between(fromScale, toScale) };
    };
  }
}
