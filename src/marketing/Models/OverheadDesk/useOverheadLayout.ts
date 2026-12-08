"use client";

import { type RefObject, useEffect, useState } from "react";

import type { OverheadLayout } from "@/marketing/Models/ProviderStage/overhead/OverheadScene";

/** How much the frame's shape, or an edge of the copy as a share of it, may change before the desk is laid out again. */
const ALIKE = 0.01;

/** The frame's shape, and where the copy lies over it as shares of it: none when the copy sits apart, above it on a phone. */
function measure(frame: HTMLElement, copy: HTMLElement): OverheadLayout {
  const box = frame.getBoundingClientRect();
  const words = copy.getBoundingClientRect();
  const left = Math.max(words.left, box.left);
  const right = Math.min(words.right, box.right);
  const top = Math.max(words.top, box.top);
  const bottom = Math.min(words.bottom, box.bottom);
  const aspect = box.width / box.height;
  if (right <= left || bottom <= top) return { aspect };
  const share = (edge: number, from: number, across: number) => (edge - from) / across;
  return {
    aspect,
    clear: { left: share(left, box.left, box.width), right: share(right, box.left, box.width), top: share(top, box.top, box.height), bottom: share(bottom, box.top, box.height) },
  };
}

/** `next`, keeping `current` itself if the two are near enough the same that the desk needn't be laid out again, and `current`'s shape if only the copy moved: the styles fix the shape, so a change past rounding of pixels is a new one. */
function settle(current: OverheadLayout | undefined, next: OverheadLayout): OverheadLayout {
  if (!current || Math.abs(current.aspect - next.aspect) > ALIKE * next.aspect) return next;
  return alike(current, next) ? current : { ...next, aspect: current.aspect };
}

/** Whether two layouts of the same shape have the copy near enough the same place that the desk needn't be laid out again. */
function alike(current: OverheadLayout, next: OverheadLayout): boolean {
  if (!current.clear || !next.clear) return current.clear === next.clear;
  const [was, now] = [current.clear, next.clear];
  return [was.left - now.left, was.right - now.right, was.top - now.top, was.bottom - now.bottom].every((change) => Math.abs(change) <= ALIKE);
}

/**
 * The overhead desk's layout, read from the page: the frame's shape as the
 * styles set it, and where the copy lies over it. Read again as the page
 * resizes, so crossing to a phone's layout lays the desk out anew; `undefined`
 * until the page is measured.
 * @param frame The box the desk is drawn in.
 * @param copy The box the copy is set in.
 */
export function useOverheadLayout(frame: RefObject<HTMLElement | null>, copy: RefObject<HTMLElement | null>): OverheadLayout | undefined {
  const [layout, setLayout] = useState<OverheadLayout>();
  useEffect(() => {
    const [box, words] = [frame.current, copy.current];
    if (!box || !words) return;
    // A ResizeObserver reports once as soon as it starts, so this measures now and on every resize.
    const observer = new ResizeObserver(() => setLayout((current) => settle(current, measure(box, words))));
    observer.observe(box);
    observer.observe(words);
    return () => observer.disconnect();
  }, [frame, copy]);
  return layout;
}
