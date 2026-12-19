import { Mesh, type MeshPhysicalMaterial, type Quaternion, NeutralToneMapping, PMREMGenerator, PerspectiveCamera, SRGBColorSpace, Scene, type Texture, VSMShadowMap, WebGLRenderer } from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

import { ContactShadows } from "@/ui/graphics/SolidStage/floor/ContactShadows";
import { FloorPulses } from "@/ui/graphics/SolidStage/floor/FloorPulses";
import { FloorShadow } from "@/ui/graphics/SolidStage/floor/FloorShadow";
import { StageLights } from "@/ui/graphics/SolidStage/lighting/StageLights";
import { FinishMaterials } from "@/ui/graphics/SolidStage/materials/FinishMaterials";
import { finishes } from "@/ui/graphics/SolidStage/materials/finishes";
import { PiecePaint } from "@/ui/graphics/SolidStage/materials/PiecePaint";
import { printMesh } from "@/ui/graphics/SolidStage/materials/printMesh";
import { PieceGeometries } from "@/ui/graphics/SolidStage/PieceGeometries";
import { StagePointer } from "@/ui/graphics/SolidStage/pointer/StagePointer";
import type { ScenePiece, SchemeFinish, SrgbColor, StageBleed, StageFloor, StagePulse, StageView } from "@/ui/graphics/SolidStage/stageTypes";
import type { StageTracker } from "@/ui/graphics/SolidStage/tracking/StageTracker";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";

/** The token colours for the body, the accent, the rim light and the floor, and whether the page is dark. */
export type StageColors = { body: SrgbColor; accent: SrgbColor; rim: SrgbColor; floor: SrgbColor; dark: boolean };

export type StageOptions = {
  /** The finish of body pieces that name none, and the one that sets the rim light. */
  bodyFinish: SchemeFinish;
  /** The floor the pieces stand on, if they stand on one: it catches the key light's shadows. */
  floor?: StageFloor;
  /** How far the canvas reaches past the frame the camera frames, if it does. */
  bleed?: StageBleed;
  /** Lets a mouse grab and turn each piece. */
  draggable: boolean;
  /** Called whenever a drag turns a piece, so a still stage can redraw. */
  onDrag: () => void;
  /** Told where everything is on screen after each render and as the pointer moves between pieces, if given. */
  tracker?: StageTracker;
  /** Pulses of light on the floor under pieces, read each frame, if pieces can pulse. Needs a floor. */
  pulses?: () => ReadonlyArray<StagePulse>;
  /** Motion is reduced: no pulses play. */
  instant?: boolean;
  /** Called with a piece that can be picked when it is clicked or tapped, if given. */
  onPick?: (piece: number) => void;
};

/** How high the pulses lie above the floor: a hair above the contact shadows, so they lie on top. */
const PULSE_LIFT = 0.003;
/** How soft the studio room's reflections are: the blur its environment map is prefiltered with. */
const ROOM_BLUR = 0.04;
/** The nearest and farthest the camera sees, in scene units: every scene sits well within. */
const CAMERA_NEAR = 0.1;
const CAMERA_FAR = 100;
/** What a pose leaves out: at the origin, unturned, full size. Shared, since a pose is read for every piece every frame. */
const AT_REST = { position: [0, 0, 0] as Vec3, rotation: [0, 0, 0] as Vec3, scale: [1, 1, 1] as Vec3 };

/**
 * Glossy solids on a transparent canvas, in a soft studio light with a
 * coloured rim light behind them. Each piece moves by its own pose, and a
 * drag turns just the piece under the pointer, which stays where it is let go.
 */
export class Stage {
  private readonly renderer: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly pmrem: PMREMGenerator;
  private readonly environment: Texture;
  private readonly materials = new FinishMaterials();
  private readonly geometries = new PieceGeometries();
  private readonly meshes: ReadonlyArray<Mesh>;
  private readonly shadows: ContactShadows;
  private readonly lights: StageLights;
  private readonly floorLook: FloorShadow | undefined;
  private readonly camera: PerspectiveCamera;
  private readonly pulseDrawing: FloorPulses | undefined;
  private readonly pointer: StagePointer;
  private readonly paint: PiecePaint;
  /** The time last drawn, to redraw after a resize clears the canvas. */
  private drawnAt: number | undefined;
  /** The drawing buffer's size and pixel ratio as last fitted. */
  private size = "";

  /**
   * @param canvas The canvas to draw on; the stage takes its WebGL context.
   * @param pieces The meshed pieces, in the order every index refers to.
   * @param view The camera.
   * @param colors The token colours, resolved for the page's scheme.
   */
  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly pieces: ReadonlyArray<ScenePiece>,
    view: StageView,
    colors: StageColors,
    private readonly options: StageOptions,
  ) {
    const { floor, bleed, pulses, instant = false } = options;
    this.renderer = Stage.studioRenderer(canvas, Boolean(floor));
    this.pmrem = new PMREMGenerator(this.renderer);
    this.environment = this.pmrem.fromScene(new RoomEnvironment(), ROOM_BLUR).texture;
    this.scene.environment = this.environment;
    this.meshes = pieces.map((piece) => this.addMesh(piece));
    this.shadows = new ContactShadows(this.scene, pieces);
    this.lights = new StageLights(this.scene, view, floor);
    this.floorLook = floor ? new FloorShadow(this.scene, this.lights.key, floor, this.lights.aim) : undefined;
    this.camera = new PerspectiveCamera(view.fov, 1, CAMERA_NEAR, CAMERA_FAR);
    this.camera.position.set(...view.position);
    this.camera.lookAt(...view.target);
    this.pulseDrawing = pulses && floor ? new FloorPulses(this.scene, floor.height + PULSE_LIFT, instant) : undefined;
    this.pointer = new StagePointer(canvas, this.camera, this.meshes, pieces, { ...options, bleed });
    this.paint = new PiecePaint(pieces, this.meshes, this.materials, options.bodyFinish);
    this.recolor(colors);
    this.fit();
  }

  /**
   * Compiles every piece's shaders, in view or not, off the main thread where
   * the browser can. Without it, each compiles on the frame its piece first
   * comes into view, stalling the thread mid-motion. Resolves once all are ready.
   */
  async compile() {
    await this.renderer.compileAsync(this.scene, this.camera);
  }

  /** Draws one frame, `time` seconds in. */
  render(time: number) {
    this.drawnAt = time;
    this.pieces.forEach((piece, i) => Stage.poseMesh(this.meshes[i], piece, time, this.pointer.turnOf(i), Boolean(this.options.floor)));
    this.shadows.place(time);
    if (this.pulseDrawing && this.options.pulses) this.pulseDrawing.update(this.options.pulses(), this.standing, time);
    this.renderer.render(this.scene, this.camera);
    this.pointer.report();
  }

  /**
   * Fits the drawing buffer to the canvas's size on the page, if it changed,
   * and redraws the last frame at once: resizing the buffer clears it, and a
   * cleared canvas left for the browser to paint shows as a flicker.
   */
  resize() {
    if (this.fit() && this.drawnAt !== undefined) this.render(this.drawnAt);
  }

  /** Repaints everything for the page's colours and scheme. */
  recolor({ body, accent, rim, floor, dark }: StageColors) {
    const scheme = dark ? "dark" : "light";
    this.floorLook?.recolor(dark, floor);
    this.paint.apply(scheme, body, accent);
    this.pulseDrawing?.setColor(accent);
    const lead = finishes[this.options.bodyFinish[scheme]];
    this.lights.recolor({ rim: lead.rimLight ?? rim, rimStrength: lead.rimStrength ?? 1, floor, dark });
  }

  /** Frees everything the stage made on the GPU, then its WebGL context. The stage is unusable after. */
  dispose() {
    this.paint.dispose();
    this.meshes.forEach(Stage.disposePrints);
    this.pointer.dispose();
    this.pulseDrawing?.dispose();
    this.shadows.dispose();
    this.floorLook?.dispose();
    this.lights.dispose();
    this.geometries.dispose();
    this.materials.dispose();
    this.environment.dispose();
    this.pmrem.dispose();
    this.renderer.dispose();
  }

  /** A mesh for `piece`, in the scene, carrying its print. */
  private addMesh(piece: ScenePiece): Mesh {
    const mesh = new Mesh(this.geometries.of(piece), this.materials.accent);
    if (piece.morph) mesh.updateMorphTargets();
    mesh.castShadow = Boolean(this.options.floor);
    if (piece.print) mesh.add(printMesh(piece.print));
    this.scene.add(mesh);
    return mesh;
  }

  /** Where piece `piece` stands, for its pulses: made once, as pulses play every frame. */
  private readonly standing = (piece: number) => this.meshes[piece].position;

  /** Sizes the drawing buffer and camera to the canvas, if its size changed; whether it did. */
  private fit(): boolean {
    const { clientWidth: width, clientHeight: height } = this.canvas;
    const ratio = Math.min(window.devicePixelRatio, 2);
    const next = `${width}x${height}@${ratio}`;
    if (!width || !height || next === this.size) return false;
    this.size = next;
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(width, height, false);
    this.floorLook?.resize(width * ratio, height * ratio);
    const { bleed } = this.options;
    if (bleed) {
      // The camera frames the frame; the canvas is that frame widened on each
      // side, drawn as an off-centre window onto the same view.
      const frameWidth = width / (1 + bleed.left + bleed.right);
      const frameHeight = height / (1 + bleed.top + bleed.bottom);
      this.camera.aspect = frameWidth / frameHeight;
      this.camera.setViewOffset(frameWidth, frameHeight, -bleed.left * frameWidth, -bleed.top * frameHeight, width, height);
    } else this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    return true;
  }

  /** A renderer for a transparent studio shot. Variance shadow maps blur well, for the soft shadows of a studio light. */
  private static studioRenderer(canvas: HTMLCanvasElement, shadows: boolean): WebGLRenderer {
    const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = NeutralToneMapping;
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.shadowMap.enabled = shadows;
    renderer.shadowMap.type = VSMShadowMap;
    return renderer;
  }

  /** Frees the prints a mesh carries. */
  private static disposePrints(mesh: Mesh) {
    mesh.children.forEach((child) => {
      if (!(child instanceof Mesh)) return;
      const material = child.material as MeshPhysicalMaterial;
      child.geometry.dispose();
      material.map?.dispose();
      material.dispose();
    });
  }

  /**
   * Sets `mesh` to `piece`'s pose `time` seconds in: place, turn, size, shape,
   * and whether it casts its shadow.
   *
   * @param turn A drag's turn, put on top of the pose about the scene's own axes.
   * @param onFloor Whether the stage has a floor for shadows to fall on.
   */
  private static poseMesh(mesh: Mesh, piece: ScenePiece, time: number, turn: Quaternion | undefined, onFloor: boolean) {
    const { position = AT_REST.position, rotation = AT_REST.rotation, quaternion, scale = AT_REST.scale } = piece.pose(time);
    mesh.position.set(...position);
    if (quaternion) mesh.quaternion.set(...quaternion);
    else mesh.rotation.set(...rotation);
    if (turn) mesh.quaternion.premultiply(turn);
    mesh.scale.set(...scale);
    if (piece.morph && mesh.morphTargetInfluences) mesh.morphTargetInfluences[0] = piece.morph.amount(time);
    if (onFloor && piece.castsShadow) mesh.castShadow = piece.castsShadow(time);
  }
}
