"use client";

import { useState, useSyncExternalStore } from "react";

import { StageTracker } from "@/ui/graphics/SolidStage/tracking/StageTracker";

/**
 * A tracker for a `SolidStage`'s `tracker`, and what it has told so far.
 * The track changes only when the pieces are first placed or the hovered or
 * held piece changes, so a moving stage re-renders nothing: annotations follow
 * the pieces by subscribing to the tracker themselves.
 */
export function useStageTracker() {
  const [tracker] = useState(() => new StageTracker());
  const track = useSyncExternalStore(tracker.subscribe, tracker.read, tracker.read);
  return [tracker, track] as const;
}
