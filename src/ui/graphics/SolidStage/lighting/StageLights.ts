import { DirectionalLight, HemisphereLight, SRGBColorSpace, type Scene } from "three";

import type { Vec3 } from "@/ui/graphics/vector/Vec3";
import type { SrgbColor, StageFloor, StageView } from "@/ui/graphics/SolidStage/stageTypes";

/** The rim light's usual strength: a light from behind that outlines the solids. */
const RIM = 3.2;
/** Where the key light shines from, relative to what it lights: above, in front and to the left. */
const KEY = [-2.5, 3, 4] as const;
/**
 * On a dark page the lit floor throws a little of its light back up onto
 * what stands on it, as a real floor does: this strong, in the floor's colour.
 */
const BOUNCE = 1.4;

/** How the rim and the floor's bounce are coloured: by the lead finish, and by the page. */
export type LightColors = { rim: SrgbColor; rimStrength: number; floor: SrgbColor; dark: boolean };

/**
 * A studio's lights: a key light from above, front and left, which casts
 * the shadows; a rim light from behind; and, on a dark page, a bounce from
 * the lit floor below.
 */
export class StageLights {
  /** The key light: the one that casts the shadows, which the floor and its shadow camera follow. */
  readonly key = new DirectionalLight(0xffffff, 1.6);
  /**
   * Where the key light aims: the floor under the camera's target, so its
   * shadow covers the floor there, or the origin with no floor. Only its
   * direction lights the pieces, so either way they are lit alike.
   */
  readonly aim: Vec3;
  private readonly rim = new DirectionalLight(0xffffff, RIM);
  /** Light from below only: the sky side is dark, so nothing is lit from above twice. */
  private readonly bounce = new HemisphereLight(0x000000, 0x000000, 0);

  /**
   * @param scene Where the lights go.
   * @param view The camera, whose target the key light aims at.
   * @param floor The floor, if any: the key light covers it with shadow and, on a dark page, it bounces light back up.
   */
  constructor(
    scene: Scene,
    view: StageView,
    private readonly floor?: StageFloor,
  ) {
    this.aim = floor ? [view.target[0], floor.height, view.target[2]] : [0, 0, 0];
    const [x, y, z] = this.aim;
    this.key.position.set(x + KEY[0], y + KEY[1], z + KEY[2]);
    this.key.target.position.set(x, y, z);
    this.rim.position.set(3, -1.5, -3);
    scene.add(this.key, this.key.target, this.rim, this.bounce);
  }

  /**
   * Tints the rim light for the lead finish and, on a dark page, has the lit floor bounce its colour back up.
   */
  recolor({ rim, rimStrength, floor, dark }: LightColors) {
    this.rim.color.setRGB(...rim, SRGBColorSpace);
    this.rim.intensity = RIM * rimStrength;
    this.bounce.groundColor.setRGB(...floor, SRGBColorSpace);
    this.bounce.intensity = this.floor && dark ? BOUNCE : 0;
  }

  /** Frees the bounce light. The key light's shadow map is freed with the floor that asked for it. */
  dispose() {
    this.bounce.dispose();
  }
}
