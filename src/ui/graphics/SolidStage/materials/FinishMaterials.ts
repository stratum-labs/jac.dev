import { MeshPhysicalMaterial } from "three";

import { finishDefaults } from "@/ui/graphics/SolidStage/materials/finishDefaults";
import { finishes } from "@/ui/graphics/SolidStage/materials/finishes";
import { paintSurface } from "@/ui/graphics/SolidStage/materials/paintSurface";
import type { Finish } from "@/ui/graphics/SolidStage/stageTypes";

/** A stage's materials: the accent's token gloss, and one per finish in use, shared by every piece in that finish. */
export class FinishMaterials {
  /** The gloss for accent pieces, painted the accent token's colour. */
  readonly accent = new MeshPhysicalMaterial(finishes.gloss.params);
  private readonly byFinish = new Map<Finish, MeshPhysicalMaterial>();

  /** The material for `finish`, made the first time it is asked for. */
  of(finish: Finish): MeshPhysicalMaterial {
    let material = this.byFinish.get(finish);
    if (!material) {
      const spec = finishes[finish];
      material = new MeshPhysicalMaterial({ ...finishDefaults, ...spec.params });
      paintSurface(material, finish, spec.surface);
      this.byFinish.set(finish, material);
    }
    return material;
  }

  /** Frees every material made, the accent's included. */
  dispose() {
    this.byFinish.forEach((material) => material.dispose());
    this.accent.dispose();
  }
}
