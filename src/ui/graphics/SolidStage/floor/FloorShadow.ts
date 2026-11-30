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

import type { Vec3 } from "@/ui/graphics/vector/Vec3";
import type { StageFloor } from "@/ui/graphics/SolidStage/stageTypes";

/** How soft the floor's shadows are: their blur in shadow-map texels, and the map's size. */
const BLUR = 14;
const MAP = 1024;
/** Samples taken across that blur: more is smoother and slower. */
const BLUR_SAMPLES = 16;
/** Where the light's shadow camera starts seeing, just in front of the light. */
const LENS_NEAR = 0.1;
/** Pixels across the lit pool's fade: a smooth falloff needs no more. */
const POOL_TEXTURE = 128;
/** The lit floor of a dark page: full strength out to this share of its reach, fading to nothing at its edge. */
const POOL_FULL = 0.3;
/**
 * However far the floor reaches, it fades out over this share of the canvas
 * at each of its edges, so it never meets a border in a line.
 */
const EDGE = 0.15;

/** sRGB channels, 0 to 1. */
type Rgb = readonly [r: number, g: number, b: number];

/**
 * A floor centred at `at` that catches `light`'s shadows, with the light set
 * to cast them over the floor's reach. The renderer's shadow map and each
 * caster's `castShadow` are the caller's.
 */
export class FloorShadow {
  private readonly plane: PlaneGeometry;
  private readonly catcher: ShadowMaterial;
  private readonly fade = FloorShadow.poolFade();
  /** Lit only by the scene's lights, never its reflections: matte, as a floor is. */
  private readonly pool = new MeshLambertMaterial({ transparent: true, alphaMap: this.fade, depthWrite: false });
  /** The canvas's drawing size, which both looks fade out toward the edges of. */
  private readonly viewport = { value: new Vector2(1, 1) };
  private readonly mesh: Mesh<PlaneGeometry, ShadowMaterial | MeshLambertMaterial>;

  /**
   * @param scene Where the floor goes.
   * @param light The key light, which casts the shadows.
   * @param floor How far the floor reaches and how dark its shadows are.
   * @param at Where its middle is: under the camera's target.
   */
  constructor(
    scene: Scene,
    private readonly light: DirectionalLight,
    private readonly floor: StageFloor,
    at: Vec3,
  ) {
    this.castShadowsOverFloor();
    this.plane = new PlaneGeometry(floor.reach * 2, floor.reach * 2).rotateX(-Math.PI / 2);
    this.catcher = new ShadowMaterial({ opacity: floor.shadow, depthWrite: false });
    FloorShadow.fadeAtEdges(this.catcher, this.viewport);
    FloorShadow.fadeAtEdges(this.pool, this.viewport);
    this.mesh = new Mesh<PlaneGeometry, ShadowMaterial | MeshLambertMaterial>(this.plane, this.catcher);
    this.mesh.position.set(...at);
    this.mesh.receiveShadow = true;
    // Drawn first, under everything, contact shadows included.
    this.mesh.renderOrder = -2;
    scene.add(this.mesh);
  }

  /**
   * On a light page the floor is unseen and only darkens where shadows fall:
   * the page itself reads as the lit floor. On a dark page there is no light
   * there for a shadow to take away, so the floor becomes a matte surface in
   * `color`, lit by the same light, fading into the page at its edges, and the
   * shadows fall on that.
   */
  recolor(dark: boolean, [r, g, b]: Rgb) {
    this.pool.color.setRGB(r, g, b, SRGBColorSpace);
    this.mesh.material = dark && this.floor.dark !== "unseen" ? this.pool : this.catcher;
  }

  /** The canvas's drawing size in pixels, which the floor fades out toward the edges of. */
  resize(width: number, height: number) {
    this.viewport.value.set(width, height);
  }

  /** Frees the floor's geometry, both looks and the fade, and the key light's shadow map. */
  dispose() {
    this.plane.dispose();
    this.catcher.dispose();
    this.pool.dispose();
    this.fade.dispose();
    this.light.dispose();
  }

  /** Has the light cast soft shadows across the floor's whole reach. */
  private castShadowsOverFloor() {
    const { light, floor } = this;
    light.castShadow = true;
    light.shadow.mapSize.set(MAP, MAP);
    light.shadow.radius = BLUR;
    light.shadow.blurSamples = BLUR_SAMPLES;
    const lens = light.shadow.camera;
    lens.left = lens.bottom = -floor.reach;
    lens.right = lens.top = floor.reach;
    lens.near = LENS_NEAR;
    lens.far = light.position.distanceTo(light.target.position) + floor.reach * 2;
  }

  /** Has `material` fade out near the edges of a canvas `viewport` pixels across, whatever it shows. */
  private static fadeAtEdges(material: Material, viewport: { value: Vector2 }) {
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
  private static poolFade(): DataTexture {
    const size = POOL_TEXTURE;
    const data = new Uint8Array(size * size * 4);
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const fromCentre = Math.min(1, Math.hypot(x - size / 2 + 0.5, y - size / 2 + 0.5) / (size / 2));
        const share = Math.min(1, Math.max(0, (fromCentre - POOL_FULL) / (1 - POOL_FULL)));
        const fade = 1 - share * share * (3 - 2 * share);
        data.fill(Math.round(255 * fade), (y * size + x) * 4, (y * size + x) * 4 + 4);
      }
    const texture = new DataTexture(data, size, size);
    texture.needsUpdate = true;
    return texture;
  }
}
