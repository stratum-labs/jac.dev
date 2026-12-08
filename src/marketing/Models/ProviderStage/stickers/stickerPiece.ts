import type { SceneKit } from "@/marketing/Models/ProviderStage/providerScene";
import { stickerSize } from "@/marketing/Models/ProviderStage/stickers/stickerSize";
import { dieCut } from "@/ui/graphics/prints/dieCut";
import { extrudeField } from "@/ui/graphics/sdf/extrudeField";
import type { StagePiece } from "@/ui/graphics/SolidStage/SolidStage";

/** How round a sticker's cut edge is, in desk units. */
const EDGE_ROUND = 0.012;
/** Its anchors, for tags to hang from: two corners of the mark, as shares of its width either side of the middle. */
const ANCHOR_AT = 0.4;

/**
 * A model's mark as a die-cut sticker: paper cut a border's width round the
 * mark, the mark printed on it (its own +y, top toward -z). Pose it with
 * `stickerSize.pressed` as its scale.
 *
 * @param kit The drawn marks and their shapes, one per model.
 * @param model Which model's mark, as an index into `kit`.
 */
export function stickerPiece(kit: SceneKit, model: number): Omit<StagePiece, "pose" | "shadow"> {
  const { width, border, half } = stickerSize;
  const art = kit.art[model];
  return {
    solid: extrudeField(kit.fields[model], { width, half, edge: EDGE_ROUND, grow: border }),
    extent: width / 2 + border,
    tone: "accent",
    color: kit.paperColor,
    drag: "none",
    print: { image: dieCut(art, kit.fields[model], (border / width) * art.width, kit.paper), half: width / 2, height: half },
    anchors: [
      [-width * ANCHOR_AT, 0, -width * ANCHOR_AT],
      [width * ANCHOR_AT, 0, width * ANCHOR_AT],
    ],
  };
}
