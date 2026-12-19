import type { StageTrack, TrackedPiece } from "@/ui/graphics/SolidStage/stageTypes";

/**
 * What a stage tells about where its pieces are, for annotations to follow
 * without React rendering every frame. After each frame, and as the pointer
 * moves between pieces, the stage writes every piece's place on screen into
 * `pieces` and tells each subscriber. `read` gives the rest (whether anything
 * is placed yet, which piece is hovered, which held) as a new object only
 * when one of them changes, so `useSyncExternalStore` renders only then.
 */
export class StageTracker {
  /** Where each piece and its anchors are on screen as last drawn, by index: rewritten in place, so read them when told and never keep them. */
  readonly pieces: TrackedPiece[] = [];
  private track: StageTrack = { placed: false };
  private readonly listeners = new Set<() => void>();

  /** Calls `listener` each time the stage reports; returns the function that stops it. */
  readonly subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  /** Whether the pieces are placed, and which is hovered and which held: the same object until one of them changes. */
  readonly read = (): StageTrack => this.track;

  /**
   * Called by the stage once it has written `pieces`: notes which piece is
   * hovered and which held, then tells every subscriber.
   */
  report(hovered: number | undefined, held: number | undefined) {
    const { placed, hovered: wasHovered, held: wasHeld } = this.track;
    if (!placed || hovered !== wasHovered || held !== wasHeld) this.track = { placed: true, hovered, held };
    for (const listener of this.listeners) listener();
  }
}
