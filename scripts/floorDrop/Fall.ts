import { floorSceneBallRoll } from "@/site/floorScene/floorSceneBallRoll";
import { floorSceneLayout } from "@/site/floorScene/floorSceneLayout";

import { bakeConfig } from "./bakeConfig";
import type { Frame } from "./Frame";
import { inSight } from "./inSight";
import { jackSpheres } from "./jackSpheres";
import { spheresTouch } from "./spheresTouch";

/** A jack's fall fitted to the scene: let go at its release time, it comes to rest exactly where the scene lays it. Times are the scene's seconds. */
export class Fall {
  /**
   * @param jack Which of `floorSceneLayout.jacks` it is.
   * @param seed The seed it was simulated from.
   * @param frames Its fall from release to rest, at `bakeConfig.rate`.
   */
  constructor(
    readonly jack: number,
    readonly seed: number,
    readonly frames: ReadonlyArray<Frame>,
  ) {}

  /** When it is let go. */
  get release(): number {
    return bakeConfig.releases[this.jack];
  }

  /** When it has come to rest. */
  get restsAt(): number {
    return this.release + this.frames.length / bakeConfig.rate;
  }

  /** When it first shows below the top of the canvas. */
  get firstSeenAt(): number {
    return this.release + this.frames.findIndex((frame) => jackSpheres(frame).some((sphere) => inSight(sphere))) / bakeConfig.rate;
  }

  /** Its pose at `time`: held at its first frame until it is let go, and at its last once it rests. */
  poseAt(time: number): Frame {
    const frame = Math.round((time - this.release) * bakeConfig.rate);
    return this.frames[Math.min(this.frames.length - 1, Math.max(0, frame))];
  }

  /** Whether it ever comes near `other`, from the start of the scene until both rest. */
  touches(other: Fall): boolean {
    const until = Math.max(this.restsAt, other.restsAt);
    for (let time = 0; time <= until; time += 1 / bakeConfig.rate) {
      const ours = jackSpheres(this.poseAt(time));
      const theirs = jackSpheres(other.poseAt(time));
      if (ours.some((ourSphere) => theirs.some((theirSphere) => spheresTouch(ourSphere, theirSphere)))) return true;
    }
    return false;
  }

  /** Whether it comes near the ball rolling in, which sets off as the scene opens, at `opens`, and slows steadily to rest. */
  touchesRollingBall(opens: number): boolean {
    const { from, duration } = floorSceneBallRoll;
    const { ball, floor } = floorSceneLayout;
    const distance = from - ball.x;
    for (let time = opens; time <= this.restsAt; time += 1 / bakeConfig.rate) {
      const rolledFor = Math.min(time - opens, duration);
      const x = from - (2 * distance * rolledFor) / duration + (distance * rolledFor * rolledFor) / (duration * duration);
      const rolling = { centre: [x, floor + ball.radius, ball.z] as const, radius: ball.radius };
      if (jackSpheres(this.poseAt(time)).some((sphere) => spheresTouch(sphere, rolling))) return true;
    }
    return false;
  }
}
