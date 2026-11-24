import { CanvasTexture, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, PlaneGeometry, SRGBColorSpace } from "three";

import type { PiecePrint } from "@/ui/graphics/solid-stage/stage-types";

/** How far above the face it sits on a print lies: a hair, so the face never shows through it. */
const LIFT = 0.001;

/**
 * The mesh a print is laid on: a flat rectangle facing +y with the image
 * across it, a hair above the face it sits on. Ink, so it takes the light as
 * a glossy print does, or, for one that shines, its own light; clear where
 * the image is.
 */
export function printMesh({ image, half, height, offset = [0, 0], shines }: PiecePrint): Mesh<PlaneGeometry, MeshPhysicalMaterial | MeshBasicMaterial> {
  const [x, z] = typeof half === "number" ? [half, half] : half;
  const geometry = new PlaneGeometry(x * 2, z * 2).rotateX(-Math.PI / 2).translate(offset[0], height + LIFT, offset[1]);
  const texture = new CanvasTexture(image);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  const face = { map: texture, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, depthWrite: false };
  const material = shines
    ? new MeshBasicMaterial({ ...face, toneMapped: false })
    : // Satin, as printed vinyl is: a soft sheen, not a mirror of the bright room that would wash its colours out seen low.
      new MeshPhysicalMaterial({ ...face, roughness: 0.5, specularIntensity: 0.45, clearcoat: 0.2, clearcoatRoughness: 0.35 });
  return new Mesh(geometry, material);
}
