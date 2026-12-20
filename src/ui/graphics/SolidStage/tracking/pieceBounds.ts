import type { TrackedPiece } from "@/ui/graphics/SolidStage/stageTypes";

/** Edges of a box on screen, as shares of the frame. */
export type PieceBox = { left: number; top: number; right: number; bottom: number };

/** Room round the ends' centres for the ends themselves, as shares of the frame. */
const MARGIN = { x: 0.03, y: 0.04 };

/** The box round a piece on screen: its anchors' extent (its centre, if it has none), with room for their own size. Read as the piece moves, so it walks the anchors rather than copying them. */
export function pieceBounds({ centre, anchors }: TrackedPiece): PieceBox {
  if (!anchors.length) return { left: centre.x - MARGIN.x, right: centre.x + MARGIN.x, top: centre.y - MARGIN.y, bottom: centre.y + MARGIN.y };
  const box = { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity };
  for (const { x, y } of anchors) {
    box.left = Math.min(box.left, x - MARGIN.x);
    box.right = Math.max(box.right, x + MARGIN.x);
    box.top = Math.min(box.top, y - MARGIN.y);
    box.bottom = Math.max(box.bottom, y + MARGIN.y);
  }
  return box;
}
