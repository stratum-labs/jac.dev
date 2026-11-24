import { Color, type MeshPhysicalMaterial, SRGBColorSpace } from "three";

import { simplexNoiseGlsl } from "@/ui/graphics/solid-stage/materials/simplex-noise-glsl";

/** sRGB channels, 0 to 1. */
type Rgb = readonly [r: number, g: number, b: number];

/**
 * A surface painted procedurally onto a solid in its own space, so it turns
 * with it. Layers, bottom up: a base with a fine grained or pitted skin,
 * patches of rust, a coat of paint chipped back to what is underneath, and
 * speckles scattered through it all, like terrazzo. Thresholds compare against
 * smooth noise that runs from about -1 to 1, so a lower threshold means more cover.
 */
export type SurfaceRecipe = {
  metal: Rgb;
  metalness: number;
  metalRoughness: number;
  rustDark: Rgb;
  rustLight: Rgb;
  rustRoughness: number;
  /** Rust shows wherever its noise is above this. */
  rustAt: number;
  /** How deep the casting's pits read, in the solid's units. */
  grain: number;
  /** Pale chips scattered through the surface, like stone in terrazzo. */
  speckle?: {
    color: Rgb;
    /** Speckles show wherever their noise is above this: higher is sparser. */
    at: number;
    /** Noise frequency across the solid: higher is finer. */
    scale: number;
  };
  paint?: {
    color: Rgb;
    /** What the paint takes on where it is about to flake: rust bleeding through. */
    stain: Rgb;
    roughness: number;
    /** Paint stays wherever its noise is above this; elsewhere it has chipped off. */
    at: number;
    /** How proud the paint stands of the metal at a chip's edge, in the solid's units. */
    thickness: number;
    /** How much more it chips toward the solid's far ends, where knocks land (0 for evenly). */
    wear: number;
  };
};

/**
 * The surface's own space, offset by where each piece stands, so pieces
 * that share a mesh still wear differently.
 */
const vertexHead = /* glsl */ `
varying vec3 vWeatherPos;
varying float vWeatherReach;
`;
const vertexBody = /* glsl */ `
#include <begin_vertex>
vWeatherPos = position + modelMatrix[3].xyz * 1.37;
vWeatherReach = length(position);
`;

const fragmentHead = /* glsl */ `
#include <common>
varying vec3 vWeatherPos;
varying float vWeatherReach;
uniform vec3 uMetal;
uniform float uMetalness;
uniform float uMetalRough;
uniform vec3 uRustDark;
uniform vec3 uRustLight;
uniform float uRustRough;
uniform float uRustAt;
uniform float uGrain;
uniform vec3 uPaint;
uniform vec3 uStain;
uniform float uPaintRough;
uniform float uPaintAt;
uniform float uPaintThickness;
uniform float uWear;
uniform vec3 uSpeckle;
uniform float uSpeckleAt;
uniform float uSpeckleScale;
${simplexNoiseGlsl}

// Tilts the surface normal by the slope of a height field across the screen.
vec3 weatherBump(vec3 surfPos, vec3 surfNorm, float height, float faceSign) {
  vec3 dpdx = dFdx(surfPos);
  vec3 dpdy = dFdy(surfPos);
  vec3 r1 = cross(dpdy, surfNorm);
  vec3 r2 = cross(surfNorm, dpdx);
  float det = dot(dpdx, r1) * faceSign;
  vec3 grad = sign(det) * (dFdx(height) * r1 + dFdy(height) * r2);
  return normalize(abs(det) * surfNorm - grad);
}
`;

/** Layers, bottom up: metal, rust over it, paint over both. */
const fragmentColor = /* glsl */ `
#include <color_fragment>
vec3 wp = vWeatherPos;
float pits = snoise(wp * 46.0) * 0.6 + snoise(wp * 105.0) * 0.4;
float rust = smoothstep(uRustAt - 0.05, uRustAt + 0.05, fbm(wp * 2.4 + 11.0) + 0.2 * pits);
vec3 rustTone = mix(uRustDark, uRustLight, smoothstep(-0.55, 0.55, fbm(wp * 4.5 + 3.0) + 0.35 * fbm(wp * 18.0) + 0.25 * pits));
vec3 bare = mix(uMetal * (0.94 + 0.06 * pits), rustTone, rust);
float chips = fbm(wp * 3.1 - 5.0) + 0.1 * pits - uWear * smoothstep(0.45, 0.95, vWeatherReach);
float paint = smoothstep(uPaintAt - 0.012, uPaintAt + 0.012, chips);
float edge = 1.0 - smoothstep(0.0, 0.2, chips - uPaintAt);
vec3 painted = mix(uPaint, uStain, 0.75 * edge * edge) * (0.95 + 0.05 * pits);
float speckle = smoothstep(uSpeckleAt, uSpeckleAt + 0.04, snoise(wp * uSpeckleScale))
  + 0.6 * smoothstep(uSpeckleAt + 0.08, uSpeckleAt + 0.12, snoise(wp * uSpeckleScale * 2.3 + 7.0));
speckle = min(speckle, 1.0);
vec3 speckled = uSpeckle * (0.8 + 0.2 * snoise(wp * uSpeckleScale * 0.5));
diffuseColor.rgb = mix(mix(bare, painted, paint), speckled, speckle);
float weatherRough = mix(mix(uMetalRough, uRustRough, rust), uPaintRough, paint) * (1.0 + 0.25 * pits);
float weatherMetal = uMetalness * (1.0 - rust) * (1.0 - paint);
float weatherHeight = uGrain * (pits * (1.0 - 0.75 * paint) + rust * fbm(wp * 14.0)) + uPaintThickness * paint;
`;

const fragmentRoughness = /* glsl */ `
#include <roughnessmap_fragment>
roughnessFactor = weatherRough;
`;
const fragmentMetalness = /* glsl */ `
#include <metalnessmap_fragment>
metalnessFactor = weatherMetal;
`;
const fragmentNormal = /* glsl */ `
#include <normal_fragment_maps>
normal = weatherBump(-vViewPosition, normal, weatherHeight, faceDirection);
`;

/** An sRGB colour in three.js's linear working space, for a shader uniform. */
const linearColor = (rgb: Rgb) => new Color().setRGB(rgb[0], rgb[1], rgb[2], SRGBColorSpace);

/**
 * Paints `recipe` onto a physical material by patching its shader, or removes
 * it when `recipe` is undefined. `key` names the look, so three.js compiles
 * each one once and switches between them.
 */
export function paintSurface(material: MeshPhysicalMaterial, key: string, recipe?: SurfaceRecipe) {
  if (material.customProgramCacheKey() === key) return;
  material.customProgramCacheKey = () => key;
  material.needsUpdate = true;
  if (!recipe) {
    material.onBeforeCompile = () => {};
    return;
  }
  const { paint, speckle } = recipe;
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      uMetal: { value: linearColor(recipe.metal) },
      uMetalness: { value: recipe.metalness },
      uMetalRough: { value: recipe.metalRoughness },
      uRustDark: { value: linearColor(recipe.rustDark) },
      uRustLight: { value: linearColor(recipe.rustLight) },
      uRustRough: { value: recipe.rustRoughness },
      uRustAt: { value: recipe.rustAt },
      uGrain: { value: recipe.grain },
      uPaint: { value: linearColor(paint?.color ?? recipe.metal) },
      uStain: { value: linearColor(paint?.stain ?? recipe.metal) },
      uPaintRough: { value: paint?.roughness ?? recipe.metalRoughness },
      // With no paint, a threshold no noise reaches: nothing is painted.
      uPaintAt: { value: paint?.at ?? 10 },
      uPaintThickness: { value: paint?.thickness ?? 0 },
      uWear: { value: paint?.wear ?? 0 },
      uSpeckle: { value: linearColor(speckle?.color ?? recipe.metal) },
      // With no speckle, a threshold no noise reaches.
      uSpeckleAt: { value: speckle?.at ?? 10 },
      uSpeckleScale: { value: speckle?.scale ?? 1 },
    });
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>\n${vertexHead}`)
      .replace("#include <begin_vertex>", vertexBody);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", fragmentHead)
      .replace("#include <color_fragment>", fragmentColor)
      .replace("#include <roughnessmap_fragment>", fragmentRoughness)
      .replace("#include <metalnessmap_fragment>", fragmentMetalness)
      .replace("#include <normal_fragment_maps>", fragmentNormal);
  };
}
