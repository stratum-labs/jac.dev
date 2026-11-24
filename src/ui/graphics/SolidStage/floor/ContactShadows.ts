import { DataTexture, Mesh, MeshBasicMaterial, PlaneGeometry, type Scene } from "three";

import type { ScenePiece } from "@/ui/graphics/SolidStage/stageTypes";

/** Pixels across the shadow's texture: it is only ever a soft blur. */
const TEXTURE_SIZE = 64;
/** How far above the floor a contact shadow lies: a hair, so it never flickers into it. */
const LIFT = 0.002;

/**
 * Soft dark discs lying flat on the floor under the pieces that cast them,
 * where the key light's shadow alone would leave them looking set down too
 * lightly. Drawn before the pieces, so clear plastics show them through.
 */
export class ContactShadows {
  private readonly texture = ContactShadows.shadowTexture();
  private readonly plane = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  private readonly meshes: ReadonlyArray<Mesh<PlaneGeometry, MeshBasicMaterial> | undefined>;

  /**
   * @param scene Where the shadows are drawn.
   * @param pieces The stage's pieces; those with a `shadow` get one.
   */
  constructor(
    scene: Scene,
    private readonly pieces: ReadonlyArray<ScenePiece>,
  ) {
    this.meshes = pieces.map((piece) => {
      if (!piece.shadow) return undefined;
      const material = new MeshBasicMaterial({ color: 0x000000, map: this.texture, transparent: true, depthWrite: false });
      const mesh = new Mesh(this.plane, material);
      mesh.renderOrder = -1;
      scene.add(mesh);
      return mesh;
    });
  }

  /** Lays each shadow where its piece's falls `time` seconds in. */
  place(time: number) {
    this.pieces.forEach((piece, i) => {
      const mesh = this.meshes[i];
      if (!mesh || !piece.shadow) return;
      const { position: at, radius, opacity } = piece.shadow(time);
      mesh.position.set(at[0], at[1] + LIFT, at[2]);
      mesh.scale.set(radius * 2, 1, radius * 2);
      mesh.material.opacity = opacity;
    });
  }

  /** Frees each shadow's material, the shared plane and the texture. */
  dispose() {
    this.meshes.forEach((mesh) => mesh?.material.dispose());
    this.plane.dispose();
    this.texture.dispose();
  }

  /** A soft round shadow: black, fading from its centre to nothing at its edge. */
  private static shadowTexture(): DataTexture {
    const size = TEXTURE_SIZE;
    const data = new Uint8Array(size * size * 4);
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const r = Math.min(1, Math.hypot(x - size / 2 + 0.5, y - size / 2 + 0.5) / (size / 2));
        const fade = (1 - r) * (1 - r);
        data[(y * size + x) * 4 + 3] = Math.round(255 * fade * fade * (3 - 2 * fade));
      }
    const texture = new DataTexture(data, size, size);
    texture.needsUpdate = true;
    return texture;
  }
}
