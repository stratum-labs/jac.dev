import { Color, FrontSide, type MeshPhysicalMaterialParameters } from "three";

/** Every setting a finish may change, at rest, so switching finishes leaves nothing behind. */
export const finishDefaults: MeshPhysicalMaterialParameters = {
  transparent: false,
  opacity: 1,
  side: FrontSide,
  roughness: 0.5,
  metalness: 0,
  clearcoat: 0,
  clearcoatRoughness: 0,
  iridescence: 0,
  sheen: 0,
  envMapIntensity: 1,
  transmission: 0,
  thickness: 0,
  ior: 1.5,
  dispersion: 0,
  attenuationColor: new Color(0xffffff),
  attenuationDistance: Infinity,
  specularIntensity: 1,
};
