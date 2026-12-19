import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from "react";

import type { SceneTag as Tag } from "@/marketing/Models/ProviderStage/providerScene";
import { modelProviders } from "@/marketing/providers/modelProviders";
import { FollowingPin } from "@/ui/annotate/FollowingPin";
import { TickerTag } from "@/ui/annotate/TickerTag";
import type { TrackedPiece } from "@/ui/graphics/SolidStage/stageTypes";
import { type PieceBox, pieceBounds } from "@/ui/graphics/SolidStage/tracking/pieceBounds";
import type { StageTracker } from "@/ui/graphics/SolidStage/tracking/StageTracker";

/** Which corner of its sticker a tag hangs from: above it or below, along its left edge or its right. */
type Hang = { side: "left" | "right"; end: "top" | "bottom" };

/** A tag's size, as shares of the frame's width and height. */
type TagSize = { width: number; height: number };

/** Every corner a tag may hang from, the one it starts at first. */
const HANGS: ReadonlyArray<Hang> = [
  { side: "left", end: "top" },
  { side: "right", end: "top" },
  { side: "left", end: "bottom" },
  { side: "right", end: "bottom" },
];

/** How tags choose where to hang. */
const tagHang = {
  /** How much worse a share of the tag past the frame's edge is than one over another sticker: it may be cut off, or lie over the copy. */
  pastEdge: 4,
  /** How much less of the tag, as a share of its own area, another corner must cover before the tag moves there, so it doesn't flicker as stickers slide. */
  better: 0.3,
} as const;

/** The box a tag of `size` covers hung from `box` as `hang` says, as shares of the frame. */
function tagBox(box: PieceBox, hang: Hang, { width, height }: TagSize): PieceBox {
  const left = hang.side === "left" ? box.left : box.right - width;
  const top = hang.end === "top" ? box.top - height : box.bottom;
  return { left, right: left + width, top, bottom: top + height };
}

/** How much a tag hung so hides: its overlap with every other sticker, and what of it falls past the frame, weighted as `tagHang` says. */
function hidden(tag: PieceBox, others: ReadonlyArray<PieceBox>): number {
  const covered = others.reduce((sum, other) => sum + overlap(tag, other), 0);
  const area = (tag.right - tag.left) * (tag.bottom - tag.top);
  const past = area - overlap(tag, { left: 0, top: 0, right: 1, bottom: 1 });
  return covered + past * tagHang.pastEdge;
}

/** The area two boxes share. */
function overlap(first: PieceBox, second: PieceBox): number {
  const across = Math.min(first.right, second.right) - Math.max(first.left, second.left);
  const down = Math.min(first.bottom, second.bottom) - Math.max(first.top, second.top);
  return Math.max(0, across) * Math.max(0, down);
}

/** Where a tag hung at `current` should hang now: the corner that hides least, if it hides enough less to be worth moving. */
function nextHang(current: Hang, box: PieceBox, others: ReadonlyArray<PieceBox>, size: TagSize): Hang {
  const hiding = (hang: Hang) => hidden(tagBox(box, hang, size), others);
  const best = HANGS.reduce((winner, hang) => (hiding(hang) < hiding(winner) ? hang : winner));
  return hiding(current) - hiding(best) > tagHang.better * size.width * size.height ? best : current;
}

/**
 * The corner a tag hangs from, moved as the stickers do to whichever covers
 * least of the others. The tag's size is measured as it lays out and as the
 * frame resizes, never as the stickers move, which would force a layout every
 * frame; the corner is chosen afresh each time the stage reports, and renders
 * only when it changes.
 */
function useTagHang(tag: Tag, tracker: StageTracker) {
  const placed = useRef<HTMLDivElement>(null);
  const size = useRef<TagSize>(undefined);
  const [hang, setHang] = useState<Hang>(HANGS[0]);
  const rehang = useEffectEvent(() => {
    const piece = tracker.pieces[tag.piece];
    const measured = size.current;
    if (!piece || !measured) return;
    const others = tracker.pieces.filter((_, index) => index !== tag.piece).map(pieceBounds);
    setHang((current) => nextHang(current, pieceBounds(piece), others, measured));
  });
  useLayoutEffect(() => {
    const element = placed.current;
    const frame = element?.offsetParent;
    if (!element || !(frame instanceof HTMLElement)) return;
    const measure = () => {
      if (!frame.clientWidth || !frame.clientHeight) return;
      size.current = { width: element.offsetWidth / frame.clientWidth, height: element.offsetHeight / frame.clientHeight };
      rehang();
    };
    measure();
    const sizing = new ResizeObserver(measure);
    sizing.observe(element);
    sizing.observe(frame);
    return () => sizing.disconnect();
  }, [tag.piece, tag.model]);
  useEffect(() => tracker.subscribe(() => rehang()), [tracker]);
  return { placed, hang };
}

/** The corner of `piece`'s box on screen that a tag hung as `hang` says sits on. */
function cornerOf(piece: TrackedPiece, hang: Hang) {
  const box = pieceBounds(piece);
  return { x: box[hang.side], y: box[hang.end] };
}

/**
 * The agent's tag hung from a corner of a sticker, naming its model and the
 * provider it goes through: above its top left, unless another corner keeps
 * it clear of more of the other stickers. It follows its sticker as the
 * tracker reports.
 */
export function SceneTag({ tag, tracker }: { tag: Tag; tracker: StageTracker }) {
  const { placed, hang } = useTagHang(tag, tracker);
  const provider = modelProviders[tag.model];
  return (
    <FollowingPin
      ref={placed}
      subscribe={tracker.subscribe}
      place={() => cornerOf(tracker.pieces[tag.piece], hang)}
      align={`${hang.end === "top" ? "bottom" : "top"}-${hang.side}`}
    >
      {provider ? <TickerTag label={provider.name} detail={`via ${provider.via}`} caps={false} /> : <TickerTag label="agent" />}
    </FollowingPin>
  );
}
