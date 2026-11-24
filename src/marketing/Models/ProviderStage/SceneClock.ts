import type { Quat } from "@/ui/graphics/quaternion/Quat";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";

/** Where a piece is at one moment: always a place and a turn, and a size if not its own. */
export type ScenePose = { position: Vec3; quaternion: Quat; scale?: Vec3 };

/** How a piece moves from some moment on, by the stage's time (seconds). */
export type Move = (time: number) => ScenePose;

/**
 * A scene's time as last drawn, and each moving piece's current move. A
 * change replaces a piece's move from some moment on, and the piece picks it
 * up next frame.
 */
export class SceneClock {
  /** The stage's time as last drawn: it only moves forward. */
  now = 0;
  private readonly moves: Move[];

  /** @param moves Each piece's move from the start, by index. */
  constructor(moves: ReadonlyArray<Move>) {
    this.moves = [...moves];
  }

  /** The move the `index`th piece is on now, to build a change from. */
  moveOf(index: number): Move {
    return this.moves[index];
  }

  /** Where the `index`th piece is at `time`. */
  placed(index: number, time: number): ScenePose {
    return this.moves[index](time);
  }

  /** Where the `index`th piece is at `time` as the stage draws it, the clock caught up to that time. */
  pose(index: number, time: number): ScenePose {
    this.now = Math.max(this.now, time);
    return this.placed(index, time);
  }

  /** Replaces the `index`th piece's move from `start` on with `next`, built from where the piece is then. */
  change(index: number, start: number, next: (from: ScenePose) => Move) {
    const previous = this.moves[index];
    const following = next(previous(start));
    this.moves[index] = (time) => (time < start ? previous : following)(time);
  }
}
