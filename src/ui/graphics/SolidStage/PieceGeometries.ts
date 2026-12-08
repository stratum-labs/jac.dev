import { BufferAttribute, BufferGeometry } from "three";

import type { SurfaceMesh } from "@/ui/graphics/sdf/meshSdf";
import type { Morph, ScenePiece } from "@/ui/graphics/SolidStage/stageTypes";

/** A stage's geometries: one per solid, shared by the pieces cut from it, and one of its own for each piece that changes shape. */
export class PieceGeometries {
  private readonly shared = new Map<SurfaceMesh, BufferGeometry>();
  private readonly morphed: BufferGeometry[] = [];

  /** The geometry `piece` is drawn with; a piece that changes shape carries the shape it moves toward. */
  of(piece: ScenePiece): BufferGeometry {
    if (!piece.morph) return this.solid(piece.surface);
    const geometry = this.solid(piece.surface).clone();
    geometry.morphAttributes.position = [new BufferAttribute(PieceGeometries.morphTarget(piece.surface, piece.morph), 3)];
    const target = new BufferGeometry();
    target.setAttribute("position", geometry.morphAttributes.position[0]);
    target.setIndex(geometry.getIndex());
    target.computeVertexNormals();
    geometry.morphAttributes.normal = [target.getAttribute("normal")];
    this.morphed.push(geometry, target);
    return geometry;
  }

  /** Frees every geometry made: shared and per-piece. */
  dispose() {
    this.shared.forEach((geometry) => geometry.dispose());
    this.morphed.forEach((geometry) => geometry.dispose());
  }

  private solid(surface: SurfaceMesh): BufferGeometry {
    let geometry = this.shared.get(surface);
    if (!geometry) {
      geometry = new BufferGeometry();
      geometry.setAttribute("position", new BufferAttribute(surface.positions, 3));
      geometry.setAttribute("normal", new BufferAttribute(surface.normals, 3));
      geometry.setIndex(new BufferAttribute(surface.indices, 1));
      this.shared.set(surface, geometry);
    }
    return geometry;
  }

  /** Each vertex of `surface` moved to where `morph` puts it. */
  private static morphTarget(surface: SurfaceMesh, { shape }: Morph): Float32Array {
    const { positions } = surface;
    const target = new Float32Array(positions.length);
    for (let i = 0; i < positions.length; i += 3) target.set(shape([positions[i], positions[i + 1], positions[i + 2]]), i);
    return target;
  }
}
