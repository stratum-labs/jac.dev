import { DoubleSide, type MeshPhysicalMaterialParameters } from "three";

import type { Finish } from "@/ui/graphics/SolidStage/stageTypes";
import type { SurfaceRecipe } from "@/ui/graphics/SolidStage/materials/paintSurface";

/**
 * How each finish takes the light. Smooth finishes are material settings and
 * take their colour from a token; textured ones also paint their own colours
 * on, since rust, old paint and stone are the colour of the material, not of
 * the page.
 */
export type FinishSpec = {
  params: MeshPhysicalMaterialParameters;
  surface?: SurfaceRecipe;
  /** The rim light's colour (sRGB) when the finish needs its own: a tinted light would tint old metal. */
  rimLight?: readonly [r: number, g: number, b: number];
  /** How bright the rim light is, as a multiple of its usual strength. */
  rimStrength?: number;
  /** The material's own colour (sRGB) in place of the token's, for finishes like clear glass. */
  color?: readonly [r: number, g: number, b: number];
};

const aged: MeshPhysicalMaterialParameters = { clearcoat: 0, envMapIntensity: 1, roughness: 0.7, metalness: 0.3 };
/** Warm daylight from behind, so rust and paint keep their own colours. */
const daylight = [1, 0.95, 0.88] as const;

/** Cool white from behind: an even rim on black, as on a product shot. */
const studio = [0.86, 0.88, 0.92] as const;

const blackPlastic: FinishSpec = {
  params: {
    clearcoat: 1,
    clearcoatRoughness: 0.06,
    iridescence: 0.1,
    iridescenceIOR: 1.3,
    iridescenceThicknessRange: [120, 420],
    envMapIntensity: 1.1,
  },
  surface: {
    metal: [0.035, 0.036, 0.04],
    metalness: 0,
    metalRoughness: 0.32,
    rustDark: [0.035, 0.036, 0.04],
    rustLight: [0.035, 0.036, 0.04],
    rustRoughness: 0.32,
    rustAt: 10,
    grain: 0.0005,
  },
};

/** JAC's sage (#5D8265) as a light. */
const BRAND_SAGE = [0.365, 0.51, 0.396] as const;

/**
 * JAC's sage, a shade under the brand's #5D8265, since the studio light
 * brightens it back up to it.
 */
const SAGE = [0.27, 0.38, 0.3] as const;

/** A single smooth colour with a faint moulded texture: no rust, paint or speckle. */
function plainSurface(color: readonly [number, number, number], roughness: number): SurfaceRecipe {
  return {
    metal: color,
    metalness: 0,
    metalRoughness: roughness,
    rustDark: color,
    rustLight: color,
    rustRoughness: roughness,
    rustAt: 10,
    grain: 0.0004,
  };
}

/**
 * Every finish a piece can be in, by name: its material settings, its colour if not a token's, and its surface and rim light if it has its own.
 */
export const finishes: Record<Finish, FinishSpec> = {
  gloss: { params: { roughness: 0.34, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 0.9 } },
  /**
   * Polished chrome plate, as metal jacks are: metal takes its colour from
   * what it reflects, so its own is a near-white silver and the studio light does the work.
   */
  chrome: { params: { roughness: 0.1, metalness: 1, clearcoat: 0, envMapIntensity: 1.25 }, color: [0.93, 0.93, 0.95], rimLight: studio },
  "cast-iron": {
    params: aged,
    rimLight: daylight,
    surface: {
      metal: [0.17, 0.12, 0.1],
      metalness: 0.3,
      metalRoughness: 0.72,
      rustDark: [0.22, 0.11, 0.07],
      rustLight: [0.36, 0.18, 0.09],
      rustRoughness: 0.9,
      rustAt: 0.32,
      grain: 0.0035,
    },
  },
  /**
   * The same iron for a dark page: a shade lighter, worn smoother and more
   * reflective, with brighter rust, so its edges catch the light on black.
   */
  "cast-iron-lit": {
    params: { ...aged, envMapIntensity: 1.4 },
    rimLight: daylight,
    surface: {
      metal: [0.27, 0.21, 0.18],
      metalness: 0.55,
      metalRoughness: 0.48,
      rustDark: [0.3, 0.15, 0.08],
      rustLight: [0.5, 0.26, 0.12],
      rustRoughness: 0.85,
      rustAt: 0.32,
      grain: 0.0035,
    },
  },
  /** Cream enamel over iron, chipped back to rust at the knocks, stained where it lifts. */
  "chipped-paint": {
    params: aged,
    rimLight: daylight,
    surface: {
      metal: [0.2, 0.16, 0.13],
      metalness: 0.4,
      metalRoughness: 0.6,
      rustDark: [0.26, 0.15, 0.08],
      rustLight: [0.62, 0.42, 0.16],
      rustRoughness: 0.9,
      rustAt: -0.25,
      grain: 0.004,
      paint: {
        color: [0.9, 0.88, 0.82],
        stain: [0.72, 0.58, 0.34],
        roughness: 0.55,
        at: -0.32,
        thickness: 0.012,
        wear: 0.4,
      },
    },
  },
  /**
   * ...or in JAC's sage (#5D8265), so the brand catches its edges. Sage is a
   * darker light than white, so it runs brighter to show as much.
   */
  "black-plastic-sage": { ...blackPlastic, rimLight: BRAND_SAGE, rimStrength: 2 },
  /**
   * The sage-rimmed black plastic cast smoky and a little clear, leaning toward
   * OpenRouter's glass: its far arms ghost through, and a thin-film rainbow
   * plays across it. Both sides are drawn, back then front.
   */
  "smoked-plastic": {
    ...blackPlastic,
    params: {
      ...blackPlastic.params,
      transparent: true,
      opacity: 0.95,
      side: DoubleSide,
      iridescence: 0.35,
      iridescenceThicknessRange: [140, 520],
      envMapIntensity: 1.3,
    },
    rimLight: BRAND_SAGE,
    rimStrength: 2,
  },
  /**
   * Bead-blasted anodised aluminium, as a laptop's shell: a fine satin metal
   * that takes its colour from the anodising. Mostly metal, whose reflections
   * stay tinted its colour; the rest a matte colour that keeps it light, with
   * its own (white) reflection turned well down and no clearcoat, so edges
   * seen side on do not wash to white.
   * Its colour is its own: JAC's sage (#5D8265) a shade lighter, since a satin
   * metal has no glossy highlights to brighten it as the figures' sage has.
   */
  anodized: { params: { metalness: 0.7, roughness: 0.44, specularIntensity: 0.12, envMapIntensity: 1.1 }, color: [0.47, 0.62, 0.5] },
  /**
   * The same anodised aluminium polished smooth, as a logo is etched into a
   * bead-blasted shell: told apart only by how it takes the light, reading a
   * shade deeper than the satin round it, as polished metal does, and
   * mirror-bright where it catches a highlight.
   */
  "anodized-polished": { params: { metalness: 0.9, roughness: 0.12, specularIntensity: 0.3, envMapIntensity: 1.3 }, color: [0.36, 0.5, 0.39] },
  /**
   * A display's cover glass round its picture: black, smooth, and only faintly
   * reflective, so its border stays black at any angle.
   */
  "display-glass": { params: { roughness: 0.14, clearcoat: 0.25, clearcoatRoughness: 0.1, specularIntensity: 0.35, envMapIntensity: 0.3 } },
  /**
   * A moulded rubber ball in JAC's sage: satin, with a soft velvety sheen at its
   * edges and a faint skin from the mould.
   */
  "sage-rubber": {
    params: { clearcoat: 0.45, clearcoatRoughness: 0.28, sheen: 0.4, sheenRoughness: 0.5 },
    rimLight: daylight,
    surface: plainSurface(SAGE, 0.42),
  },
};
