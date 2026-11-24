import { Color, DoubleSide, Mesh, type Object3D, PlaneGeometry, SRGBColorSpace, ShaderMaterial, type Vector3 } from "three";

import type { StagePulse } from "@/ui/graphics/solid-stage/stage-types";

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

type Drawn = { mesh: Mesh<PlaneGeometry, ShaderMaterial>; born: number; piece: number };

export type FloorPulses = {
  /** Starts a pulse under each of `pulses` not seen before, and plays those under way, `time` seconds in, at where each piece stands (`at`). */
  update: (pulses: ReadonlyArray<StagePulse>, at: (piece: number) => Vector3, time: number) => void;
  setColor: (rgb: readonly [number, number, number]) => void;
  dispose: () => void;
};

/**
 * Pools of light on the floor under pieces: each swells out from under its
 * piece and fades, as when an agent there starts a step. The piece stands
 * over its middle. With motion reduced (`instant`), none play.
 *
 * @param scene Where the pools are drawn.
 * @param height The floor's height, which the pools lie a hair above.
 * @param instant Motion is reduced: no pulse plays.
 */
export function createFloorPulses(scene: Object3D, height: number, instant: boolean): FloorPulses {
  const color = new Color();
  const plane = new PlaneGeometry(REACH * 2, REACH * 2).rotateX(-Math.PI / 2);
  const seen = new Set<string>();
  const drawn: Drawn[] = [];

  const update = (pulses: ReadonlyArray<StagePulse>, at: (piece: number) => Vector3, time: number) => {
    for (const { piece, id } of pulses) {
      const key = `${piece}:${id}`;
      if (seen.has(key) || instant) continue;
      seen.add(key);
      const material = new ShaderMaterial({
        uniforms: { color: { value: color }, progress: { value: 0 } },
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        side: DoubleSide,
      });
      const mesh = new Mesh(plane, material);
      scene.add(mesh);
      drawn.push({ mesh, born: time, piece });
    }
    // Forget pulses no longer asked for, so a replay pulses again.
    const asked = new Set(pulses.map(({ piece, id }) => `${piece}:${id}`));
    for (const key of [...seen]) if (!asked.has(key)) seen.delete(key);

    for (const entry of [...drawn]) {
      const progress = (time - entry.born) / LASTS;
      if (progress >= 1 || progress < 0) {
        scene.remove(entry.mesh);
        entry.mesh.material.dispose();
        drawn.splice(drawn.indexOf(entry), 1);
        continue;
      }
      const { x, z } = at(entry.piece);
      entry.mesh.position.set(x, height, z);
      entry.mesh.material.uniforms.progress.value = progress;
    }
  };

  return {
    update,
    setColor: ([r, g, b]) => color.setRGB(r, g, b, SRGBColorSpace),
    dispose: () => {
      drawn.forEach(({ mesh }) => mesh.material.dispose());
      plane.dispose();
    },
  };
}
