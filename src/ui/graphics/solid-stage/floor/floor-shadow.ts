import {
  DataTexture,
  type DirectionalLight,
  Mesh,
  MeshLambertMaterial,
  PlaneGeometry,
  SRGBColorSpace,
  type Material,
  type Scene,
  ShadowMaterial,
  Vector2,
} from "three";

import type { StageFloor, Vec3 } from "@/ui/graphics/solid-stage/stage-types";

/** How soft the floor's shadows are: their blur in shadow-map texels, and the map's size. */
const BLUR = 14;
const MAP = 1024;
/** The lit floor of a dark page: full strength out to this share of its reach, fading to nothing at its edge. */
const POOL_FULL = 0.3;
/**
 * However far the floor reaches, it fades out over this share of the canvas
 * at each of its edges, so it never meets a border in a line.
 */
const EDGE = 0.15;

/** sRGB channels, 0 to 1. */
type Rgb = readonly [r: number, g: number, b: number];

export type FloorShadow = {
  /**
   * On a light page the floor is unseen and only darkens where shadows fall:
   * the page itself reads as the lit floor. On a dark page there is no light
   * there for a shadow to take away, so the floor becomes a matte surface in
   * `color`, lit by the same light, fading into the page at its edges, and the
   * shadows fall on that.
   */
  recolor: (dark: boolean, color: Rgb) => void;
  /** The canvas's drawing size in pixels, which the floor fades out toward the edges of. */
  resize: (width: number, height: number) => void;
  dispose: () => void;
};

/** Has `material` fade out near the edges of a canvas `viewport` pixels across, whatever it shows. */
function fadeAtEdges(material: Material, viewport: { value: Vector2 }) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.floorViewport = viewport;
    shader.fragmentShader = shader.fragmentShader
      .replace("void main() {", "uniform vec2 floorViewport;\nvoid main() {")
      .replace(
        "#include <fog_fragment>",
        `#include <fog_fragment>
        {
          vec2 toEdge = min(gl_FragCoord.xy / floorViewport, 1.0 - gl_FragCoord.xy / floorViewport);
          gl_FragColor.a *= smoothstep(0.0, ${EDGE.toFixed(3)}, toEdge.x) * smoothstep(0.0, ${EDGE.toFixed(3)}, toEdge.y);
        }`,
      );
  };
  material.customProgramCacheKey = () => "floor-fades-at-edges";
}

/** Full in the middle, easing to nothing at the edge: how much of the lit floor shows. */
function poolFade(): DataTexture {
  const size = 128;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const r = Math.min(1, Math.hypot(x - size / 2 + 0.5, y - size / 2 + 0.5) / (size / 2));
      const t = Math.min(1, Math.max(0, (r - POOL_FULL) / (1 - POOL_FULL)));
      const fade = 1 - t * t * (3 - 2 * t);
      data.fill(Math.round(255 * fade), (y * size + x) * 4, (y * size + x) * 4 + 4);
    }
  const texture = new DataTexture(data, size, size);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Lays a floor centred at `at` that catches `light`'s shadows, and has the
 * light cast them over the floor's reach. The renderer's shadow map and each
 * caster's `castShadow` are the caller's.
 */
export function floorShadow(scene: Scene, light: DirectionalLight, floor: StageFloor, at: Vec3): FloorShadow {
  light.castShadow = true;
  light.shadow.mapSize.set(MAP, MAP);
  light.shadow.radius = BLUR;
  light.shadow.blurSamples = 16;
  const lens = light.shadow.camera;
  lens.left = lens.bottom = -floor.reach;
  lens.right = lens.top = floor.reach;
  lens.near = 0.1;
  lens.far = light.position.distanceTo(light.target.position) + floor.reach * 2;

  const plane = new PlaneGeometry(floor.reach * 2, floor.reach * 2).rotateX(-Math.PI / 2);
  const catcher = new ShadowMaterial({ opacity: floor.shadow, depthWrite: false });
  const fade = poolFade();
  // Lit only by the scene's lights, never its reflections: matte, as a floor is.
  const pool = new MeshLambertMaterial({ transparent: true, alphaMap: fade, depthWrite: false });
  const viewport = { value: new Vector2(1, 1) };
  fadeAtEdges(catcher, viewport);
  fadeAtEdges(pool, viewport);
  const mesh = new Mesh<PlaneGeometry, ShadowMaterial | MeshLambertMaterial>(plane, catcher);
  mesh.position.set(...at);
  mesh.receiveShadow = true;
  // Drawn first, under everything, contact shadows included.
  mesh.renderOrder = -2;
  scene.add(mesh);

  return {
    recolor: (dark, [r, g, b]) => {
      pool.color.setRGB(r, g, b, SRGBColorSpace);
      mesh.material = dark && floor.dark !== "unseen" ? pool : catcher;
    },
    resize: (width, height) => viewport.value.set(width, height),
    dispose: () => {
      plane.dispose();
      catcher.dispose();
      pool.dispose();
      fade.dispose();
      light.dispose();
    },
  };
}
