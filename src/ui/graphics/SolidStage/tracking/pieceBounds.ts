import type { TrackedPiece } from "@/ui/graphics/SolidStage/stageTypes";

/** Edges of a box on screen, as shares of the frame. */
export type PieceBox = { left: number; top: number; right: number; bottom: number };

/** Room round the ends' centres for the ends themselves, as shares of the frame. */
const MARGIN = { x: 0.03, y: 0.04 };

/** The box round a piece on screen: its anchors' extent, with room for their own size. */
export function pieceBounds({ centre, anchors }: TrackedPiece): PieceBox {
  const points = anchors.length ? anchors : [centre];
  return {
    left: Math.min(...points.map((point) => point.x)) - MARGIN.x,
    right: Math.max(...points.map((point) => point.x)) + MARGIN.x,
    top: Math.min(...points.map((point) => point.y)) - MARGIN.y,
    bottom: Math.max(...points.map((point) => point.y)) + MARGIN.y,
  };
}
