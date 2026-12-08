import type { Vec3 } from "@/ui/graphics/vector/Vec3";

import type { Frame } from "./Frame";

/** One jack's simulated fall, where it fell and came to rest, before it is fitted to the scene. */
export class Landing {
  /**
   * @param jack Which of `floorSceneLayout.jacks` it is for.
   * @param seed The seed its start was drawn from.
   * @param frames Its fall from release to rest, at `bakeConfig.rate`.
   * @param settled Whether it came to rest within `bakeConfig.settleBy`.
   * @param firstTouch Where it was when it first touched the floor.
   * @param endsDown How many of its six ends touch the floor at rest.
   */
  constructor(
    readonly jack: number,
    readonly seed: number,
    readonly frames: ReadonlyArray<Frame>,
    readonly settled: boolean,
    readonly firstTouch: Vec3 | undefined,
    readonly endsDown: number,
  ) {}

  /** Its last frame: how it lies at rest. */
  get rest(): Frame {
    return this.frames[this.frames.length - 1];
  }

  /** How far along the floor it tumbled on from where it first touched down. */
  get travel(): number {
    if (!this.firstTouch) return Infinity;
    return Math.hypot(this.rest.position[0] - this.firstTouch[0], this.rest.position[2] - this.firstTouch[2]);
  }
}
