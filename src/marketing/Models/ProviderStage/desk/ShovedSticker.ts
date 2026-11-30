import type { Move, ScenePose } from "@/marketing/Models/ProviderStage/SceneClock";
import { axisAngle } from "@/ui/graphics/quaternion/axisAngle";
import { multiply } from "@/ui/graphics/quaternion/multiply";

/** What pushes stickers aside on the desk, at a moment: its middle (x, z), how far it is turned, and how far it reaches each way along its width and depth. */
export type Footprint = {
  x: number;
  z: number;
  yaw: number;
  half: readonly [x: number, z: number];
};

/** How a shoved sticker reacts besides moving: a hop and a rock that die away. */
export type Knock = { hop: number; rock: number };

/** A turn for each unit a shoved sticker is pushed. */
const SPIN = 3;

/** How long a knock takes to die away, in seconds. */
const SETTLES = 1;
/** How fast a knock's hop and rock die away (seconds to fall to 1/e of its start), and how fast it rocks (radians a second). */
const HOP_DECAY = 0.1;
const ROCK_DECAY = 0.18;
const ROCK_RATE = 28;

/**
 * A sticker lying on the desk that anything moved into it shoves aside: pushed
 * out past the pusher's edge the shortest way, turned a little by the knock,
 * hopping and rocking a moment, and left lying where it was pushed.
 */
export class ShovedSticker {
  private x: number;
  private z: number;
  private turn = 0;
  private shovedAt = -Infinity;
  /** The unit direction across the desk it was last pushed along. */
  private push: readonly [number, number] = [1, 0];

  /**
   * @param spot Where it lies to begin with.
   * @param pusher Where the pusher is at a moment, if anything is pushing.
   * @param reach How far the sticker reaches from its middle, each way.
   * @param knock How it hops and rocks when shoved.
   */
  constructor(
    private readonly spot: ScenePose,
    private readonly pusher: (time: number) => Footprint | undefined,
    private readonly reach: number,
    private readonly knock: Knock,
  ) {
    [this.x, this.z] = [spot.position[0], spot.position[2]];
  }

  /** Where it is at `time`, shoved first by anything that has moved into it. Times must not go back. */
  readonly move: Move = (time) => {
    const footprint = this.pusher(time);
    if (footprint) this.shoveOutOf(footprint, time);
    return this.knocked(this.rest(), time - this.shovedAt);
  };

  /** Where it lies now, still. */
  rest(): ScenePose {
    return {
      position: [this.x, this.spot.position[1], this.z],
      quaternion: multiply(axisAngle([0, 1, 0], this.turn), this.spot.quaternion),
      scale: this.spot.scale,
    };
  }

  /** Pushes it out past the nearest edge of `footprint`, if it lies inside it. */
  private shoveOutOf({ x: pusherX, z: pusherZ, yaw, half }: Footprint, time: number) {
    // Into the pusher's own frame, where its footprint is a plain box.
    const [cos, sin] = [Math.cos(yaw), Math.sin(yaw)];
    const [offsetX, offsetZ] = [this.x - pusherX, this.z - pusherZ];
    let [localX, localZ] = [cos * offsetX - sin * offsetZ, sin * offsetX + cos * offsetZ];
    const [clearX, clearZ] = [half[0] + this.reach, half[1] + this.reach];
    if (Math.abs(localX) >= clearX || Math.abs(localZ) >= clearZ) return;
    if (clearX - Math.abs(localX) < clearZ - Math.abs(localZ)) localX = Math.sign(localX || 1) * clearX;
    else localZ = Math.sign(localZ || 1) * clearZ;
    const [shovedX, shovedZ] = [pusherX + cos * localX + sin * localZ, pusherZ - sin * localX + cos * localZ];
    const moved = Math.hypot(shovedX - this.x, shovedZ - this.z);
    this.push = [(shovedX - this.x) / (moved || 1), (shovedZ - this.z) / (moved || 1)];
    this.turn += moved * SPIN * (this.push[0] * this.push[1] >= 0 ? 1 : -1);
    [this.x, this.z] = [shovedX, shovedZ];
    this.shovedAt = time;
  }

  /** `placed`, `since` seconds after a knock: hopping up and rocking about the line across the push, both dying away. */
  private knocked(placed: ScenePose, since: number): ScenePose {
    if (since < 0 || since > SETTLES) return placed;
    const { hop, rock } = this.knock;
    const [x, y, z] = placed.position;
    const push = this.push;
    return {
      ...placed,
      position: [x, y + hop * Math.exp(-since / HOP_DECAY), z],
      quaternion: multiply(axisAngle([-push[1], 0, push[0]], rock * Math.exp(-since / ROCK_DECAY) * Math.sin(since * ROCK_RATE)), placed.quaternion),
    };
  }
}
