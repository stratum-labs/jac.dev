"use client";

import { useCallback, useRef, useState } from "react";

import type { StageTrack } from "@/ui/graphics/solid-stage/stage-types";

/** Movement smaller than this share of the frame is not worth a re-render. */
const STILL = 0.0005;

const barelyMoved = (a: number, b: number) => Math.abs(a - b) < STILL;

function sameTrack(a: StageTrack, b: StageTrack): boolean {
  if (a.hovered !== b.hovered || a.held !== b.held || a.pieces.length !== b.pieces.length) return false;
  return a.pieces.every((piece, i) => {
    const other = b.pieces[i];
    return (
      barelyMoved(piece.centre.x, other.centre.x) &&
      barelyMoved(piece.centre.y, other.centre.y) &&
      piece.anchors.every((anchor, j) => barelyMoved(anchor.x, other.anchors[j].x) && barelyMoved(anchor.y, other.anchors[j].y))
    );
  });
}

/**
 * The stage's latest track, for a `SolidStage`'s `onTrack`, updated only
 * when something has visibly moved, so a stage at rest re-renders nothing.
 */
export function useStageTrack() {
  const [track, setTrack] = useState<StageTrack>();
  const last = useRef<StageTrack>(undefined);
  const onTrack = useCallback((next: StageTrack) => {
    if (last.current && sameTrack(last.current, next)) return;
    last.current = next;
    setTrack(next);
  }, []);
  return [track, onTrack] as const;
}
