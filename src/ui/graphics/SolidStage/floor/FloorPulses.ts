import { Color, DoubleSide, Mesh, type Object3D, PlaneGeometry, SRGBColorSpace, ShaderMaterial, type Vector3 } from "three";

import type { StagePulse } from "@/ui/graphics/SolidStage/stageTypes";

/**
 * In the scene's units: how far a pulse spreads from the piece's middle. In
 * seconds: how long one lasts.
 */
const REACH = 1.3;
const LASTS = 1.5;

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/** A pool of light that swells out from under its piece and fades. */
const fragmentShader = /* glsl */ `
  uniform vec3 color;
  uniform float progress;
  varying vec2 vUv;
  void main() {
    float d = length(vUv * 2.0 - 1.0);
    float p = progress;
    float spread = 1.0 - pow(1.0 - p, 3.0);
    float alpha = (1.0 - smoothstep(0.1, mix(0.45, 0.95, spread), d)) * sin(3.14159 * p) * 0.8;
    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`;

/** A pulse being drawn: its pool, when it started, and the piece it is under. */
type Drawn = { mesh: Mesh<PlaneGeometry, ShaderMaterial>; born: number; piece: number };

/**
 * Pools of light on the floor under pieces: each swells out from under its
 * piece and fades, as when an agent there starts a step. The piece stands
 * over its middle. With motion reduced (`instant`), none play.
 */
export class FloorPulses {
  private readonly color = new Color();
  private readonly plane = new PlaneGeometry(REACH * 2, REACH * 2).rotateX(-Math.PI / 2);
  /** Pulses already started, by piece and id, so each plays once while it is asked for. */
  private readonly seen = new Set<string>();
  private readonly drawn: Drawn[] = [];
  /** The list of pulses last asked for: asked for again, unchanged, as it is most frames, it starts and forgets nothing. */
  private asked: ReadonlyArray<StagePulse> | undefined;

  /**
   * @param scene Where the pools are drawn.
   * @param height The floor's height, which the pools lie a hair above.
   * @param instant Motion is reduced: no pulse plays.
   */
  constructor(
    private readonly scene: Object3D,
    private readonly height: number,
    private readonly instant: boolean,
  ) {}

  /** Starts a pulse under each of `pulses` not seen before, and plays those under way, `time` seconds in, at where each piece stands (`at`). */
  update(pulses: ReadonlyArray<StagePulse>, at: (piece: number) => Vector3, time: number) {
    if (pulses !== this.asked) this.ask(pulses, time);
    // Backwards, so a pulse that ends and leaves the list skips none after it.
    for (let i = this.drawn.length - 1; i >= 0; i--) this.play(i, at, time);
  }

  /** The colour every pool glows in: the accent, as sRGB channels from 0 to 1. */
  setColor([r, g, b]: readonly [number, number, number]) {
    this.color.setRGB(r, g, b, SRGBColorSpace);
  }

  /** Frees the pools still playing and the shared plane. */
  dispose() {
    this.drawn.forEach(({ mesh }) => mesh.material.dispose());
    this.plane.dispose();
  }

  /** Starts each of a new list of `pulses` not seen before, and forgets those no longer asked for, so a replay pulses again. */
  private ask(pulses: ReadonlyArray<StagePulse>, time: number) {
    this.asked = pulses;
    for (const pulse of pulses) this.start(pulse, time);
    const asked = new Set(pulses.map(FloorPulses.keyOf));
    for (const key of this.seen) if (!asked.has(key)) this.seen.delete(key);
  }

  private start(pulse: StagePulse, time: number) {
    const key = FloorPulses.keyOf(pulse);
    if (this.seen.has(key) || this.instant) return;
    this.seen.add(key);
    const material = new ShaderMaterial({
      uniforms: { color: { value: this.color }, progress: { value: 0 } },
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      side: DoubleSide,
    });
    const mesh = new Mesh(this.plane, material);
    this.scene.add(mesh);
    this.drawn.push({ mesh, born: time, piece: pulse.piece });
  }

  /** Moves the `index`th pulse under way to its piece and on through its swell, or clears it once over. */
  private play(index: number, at: (piece: number) => Vector3, time: number) {
    const entry = this.drawn[index];
    const progress = (time - entry.born) / LASTS;
    if (progress >= 1 || progress < 0) {
      this.scene.remove(entry.mesh);
      entry.mesh.material.dispose();
      this.drawn.splice(index, 1);
      return;
    }
    const { x, z } = at(entry.piece);
    entry.mesh.position.set(x, this.height, z);
    entry.mesh.material.uniforms.progress.value = progress;
  }

  private static keyOf({ piece, id }: StagePulse) {
    return `${piece}:${id}`;
  }
}
