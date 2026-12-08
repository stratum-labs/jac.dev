import type { Quat } from "@/ui/graphics/quaternion/Quat";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";

/** Where a piece is at one moment: always a place and a turn, and a size if not its own. */
export type ScenePose = { position: Vec3; quaternion: Quat; scale?: Vec3 };

/** How a piece moves from some moment on, by the stage's time (seconds). */
export type Move = (time: number) => ScenePose;

/** A move a piece takes up at `start` (seconds), until the next one in its schedule starts. */
type Scheduled = { start: number; move: Move };

/**
 * A scene's time as last drawn, and each moving piece's schedule of moves. A
 * change replaces a piece's moves from some moment on, and the piece picks it
 * up next frame. Since time only moves forward, a move that has given way to
 * the next one is dropped as the clock passes it.
 */
export class SceneClock {
  /** The stage's time as last drawn: it only moves forward. */
  now = 0;
  private readonly schedules: Scheduled[][];

  /** @param moves Each piece's move from the start, by index. */
  constructor(moves: ReadonlyArray<Move>) {
    this.schedules = moves.map((move) => [{ start: -Infinity, move }]);
  }

  /** Where the `index`th piece is at `time`, no earlier than `now`. */
  placed(index: number, time: number): ScenePose {
    return SceneClock.moveAt(this.schedules[index], time)(time);
  }

  /** Where the `index`th piece is at `time` as the stage draws it, the clock caught up to that time. */
  pose(index: number, time: number): ScenePose {
    this.now = Math.max(this.now, time);
    this.forgetPast(index);
    return this.placed(index, time);
  }

  /** Replaces the `index`th piece's moves from `start` on with `next`, built from where the piece is then. */
  change(index: number, start: number, next: (from: ScenePose) => Move) {
    const following = next(this.placed(index, start));
    const schedule = this.schedules[index].filter((scheduled) => scheduled.start < start);
    this.schedules[index] = [...schedule, { start, move: following }];
  }

  /**
   * Plays `during` on the `index`th piece from `start` until `end` (seconds),
   * then picks up its moves where they would have been: as a tap presses a
   * sticker for a moment, whatever else it is doing.
   * @param during The interlude, given the moves it plays over.
   */
  interlude(index: number, start: number, end: number, during: (underneath: Move) => Move) {
    const schedule = [...this.schedules[index]];
    const underneath: Move = (time) => SceneClock.moveAt(schedule, time)(time);
    const before = schedule.filter((scheduled) => scheduled.start < start);
    const after = schedule.filter((scheduled) => scheduled.start > end);
    const resumed = { start: end, move: SceneClock.moveAt(schedule, end) };
    this.schedules[index] = [...before, { start, move: during(underneath) }, resumed, ...after];
  }

  /** Drops the `index`th piece's moves that gave way to another by `now`. */
  private forgetPast(index: number) {
    const schedule = this.schedules[index];
    const current = schedule.findLastIndex((scheduled) => scheduled.start <= this.now);
    if (current > 0) schedule.splice(0, current);
  }

  /** The move a schedule has a piece on at `time`: the last to start by then. */
  private static moveAt(schedule: ReadonlyArray<Scheduled>, time: number): Move {
    return (schedule.findLast((scheduled) => scheduled.start <= time) ?? schedule[0]).move;
  }
}
