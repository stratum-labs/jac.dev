import { Color, type Mesh, type MeshPhysicalMaterial, SRGBColorSpace } from "three";

import type { FinishMaterials } from "@/ui/graphics/SolidStage/materials/FinishMaterials";
import { finishes } from "@/ui/graphics/SolidStage/materials/finishes";
import type { ScenePiece, SchemeFinish, SrgbColor } from "@/ui/graphics/SolidStage/stageTypes";

/**
 * Which material each piece is drawn in, painted for the page's scheme. Body
 * pieces wear their own finish or the stage's; accent pieces the token gloss
 * unless they name a finish; a piece in a colour of its own gets its own copy.
 */
export class PiecePaint {
  /** Each piece's own copy of its material, for pieces in a colour of their own. */
  private readonly own = new Map<number, MeshPhysicalMaterial>();

  /**
   * @param pieces The stage's pieces.
   * @param meshes Their meshes, by the same index.
   * @param materials The stage's shared materials, one per finish.
   * @param bodyFinish The finish of body pieces that name none.
   */
  constructor(
    private readonly pieces: ReadonlyArray<ScenePiece>,
    private readonly meshes: ReadonlyArray<Mesh>,
    private readonly materials: FinishMaterials,
    private readonly bodyFinish: SchemeFinish,
  ) {}

  /** Dresses every piece for `scheme`, its tone painted `body` or `accent` unless its finish has a colour of its own. */
  apply(scheme: "light" | "dark", body: SrgbColor, accent: SrgbColor) {
    this.pieces.forEach((piece, i) => {
      const named = piece.finish ?? (piece.tone === "body" ? this.bodyFinish : undefined);
      if (piece.color) {
        this.own.get(i)?.dispose();
        const own = (named ? this.materials.of(named[scheme]) : this.materials.accent).clone();
        PiecePaint.paint(own, piece.color);
        this.own.set(i, own);
        this.meshes[i].material = own;
        return;
      }
      if (!named) return;
      const finish = named[scheme];
      const material = this.materials.of(finish);
      PiecePaint.paint(material, finishes[finish].color ?? (piece.tone === "body" ? body : accent));
      this.meshes[i].material = material;
    });
    PiecePaint.paint(this.materials.accent, accent);
  }

  /** Frees the copies made for pieces in a colour of their own. */
  dispose() {
    this.own.forEach((material) => material.dispose());
  }

  private static paint(material: MeshPhysicalMaterial, [r, g, b]: SrgbColor) {
    material.color = new Color().setRGB(r, g, b, SRGBColorSpace);
  }
}
