import {
  Color,
  Mesh,
  MeshPhysicalMaterial,
  NeutralToneMapping,
  PMREMGenerator,
  PerspectiveCamera,
  SRGBColorSpace,
  Scene,
  VSMShadowMap,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

import { ContactShadows } from "@/ui/graphics/solid-stage/floor/contact-shadows";
import { createFloorPulses } from "@/ui/graphics/solid-stage/floor/floor-pulses";
import { floorShadow } from "@/ui/graphics/solid-stage/floor/floor-shadow";
import { StageLights } from "@/ui/graphics/solid-stage/lighting/stage-lights";
import { FinishMaterials } from "@/ui/graphics/solid-stage/materials/finish-materials";
import { finishes } from "@/ui/graphics/solid-stage/materials/finishes";
import { printMesh } from "@/ui/graphics/solid-stage/materials/print-mesh";
import { PieceGeometries } from "@/ui/graphics/solid-stage/piece-geometries";
import { attachPieceClick } from "@/ui/graphics/solid-stage/pointer/piece-click";
import { attachPieceDrag } from "@/ui/graphics/solid-stage/pointer/piece-drag";
import { attachPieceHover } from "@/ui/graphics/solid-stage/pointer/piece-hover";
import { createPiecePicker } from "@/ui/graphics/solid-stage/pointer/piece-picker";
import type {
  ScenePiece,
  SchemeFinish,
  StageBleed,
  StageFloor,
  StagePulse,
  StageTrack,
  StageView,
} from "@/ui/graphics/solid-stage/stage-types";
import { trackPieces } from "@/ui/graphics/solid-stage/tracking/track-pieces";

/** sRGB channels, 0 to 1. */
export type Rgb = readonly [r: number, g: number, b: number];
/** The token colours for the body, the accent, the rim light and the floor, and whether the page is dark. */
export type StageColors = { body: Rgb; accent: Rgb; rim: Rgb; floor: Rgb; dark: boolean };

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
  /** Called with where everything is on screen after each render and as the pointer moves between pieces, if given. */
  onTrack?: (track: StageTrack) => void;
  /** Pulses of light on the floor under pieces, read each frame, if pieces can pulse. Needs a floor. */
  pulses?: () => ReadonlyArray<StagePulse>;
  /** Motion is reduced: no pulses play. */
  instant?: boolean;
  /** Called with a piece that can be picked when it is clicked or tapped, if given. */
  onPick?: (piece: number) => void;
};

export type Stage = {
  /** Draws one frame, `time` seconds in. */
  render: (time: number) => void;
  /**
   * Fits the drawing buffer to the canvas's size on the page, if it changed,
   * and redraws the last frame at once: resizing the buffer clears it, and a
   * cleared canvas left for the browser to paint shows as a flicker.
   */
  resize: () => void;
  recolor: (colors: StageColors) => void;
  dispose: () => void;
};

/**
 * Glossy solids on a transparent canvas, in a soft studio light with a
 * coloured rim light behind them. Each piece moves by its own pose, and a
 * drag turns just the piece under the pointer, which stays where it is let go.
 *
 * @param canvas The canvas to draw on; the stage takes its WebGL context.
 * @param pieces The meshed pieces, in the order every index refers to.
 * @param view The camera.
 * @param colors The token colours, resolved for the page's scheme.
 */
export function createStage(
  canvas: HTMLCanvasElement,
  pieces: ReadonlyArray<ScenePiece>,
  view: StageView,
  colors: StageColors,
  { bodyFinish, floor, bleed, draggable, onDrag, onTrack, pulses, instant = false, onPick }: StageOptions,
): Stage {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = NeutralToneMapping;
  renderer.outputColorSpace = SRGBColorSpace;
  // Variance shadow maps blur well, for the soft shadows of a studio light.
  renderer.shadowMap.enabled = Boolean(floor);
  renderer.shadowMap.type = VSMShadowMap;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = environment;

  const materials = new FinishMaterials();
  const geometries = new PieceGeometries();
  const meshes = pieces.map((piece) => {
    const mesh = new Mesh(geometries.of(piece), materials.accent);
    if (piece.morph) mesh.updateMorphTargets();
    mesh.castShadow = Boolean(floor);
    // A print rides on its piece, turning and moving with it.
    if (piece.print) mesh.add(printMesh(piece.print));
    scene.add(mesh);
    return mesh;
  });
  const shadows = new ContactShadows(scene, pieces);
  const lights = new StageLights(scene, view, floor);
  const floorLook = floor ? floorShadow(scene, lights.key, floor, lights.aim) : undefined;

  const camera = new PerspectiveCamera(view.fov, 1, 0.1, 100);
  camera.position.set(...view.position);
  camera.lookAt(...view.target);

  // A hair above the contact shadows, so the pulse lies on top of them.
  const pulseDrawing = pulses && floor ? createFloorPulses(scene, floor.height + 0.003, instant) : undefined;

  const pick = createPiecePicker(canvas, camera, meshes);
  // Where everything is on screen, for annotations to follow: after each render, and as the pointer moves between pieces.
  const report = onTrack
    ? () =>
        onTrack({
          hovered: hover?.hovered() ?? -1,
          held: drag?.held() ?? -1,
          pieces: trackPieces(camera, meshes, pieces.map((piece) => piece.anchors), bleed),
        })
    : undefined;
  const drag = draggable
    ? attachPieceDrag(
        canvas,
        camera,
        pick,
        pieces.map((piece) => piece.drag),
        pieces.map((piece) => piece.pull),
        () => {
          onDrag();
          report?.();
        },
      )
    : undefined;
  const hover = report ? attachPieceHover(canvas, pick, report) : undefined;
  const detachClick = onPick ? attachPieceClick(canvas, pick, (index) => Boolean(pieces[index]?.pickable), onPick) : undefined;

  const ownMaterials = new Map<number, MeshPhysicalMaterial>();
  const paint = (material: MeshPhysicalMaterial, [r, g, b]: Rgb) => {
    material.color = new Color().setRGB(r, g, b, SRGBColorSpace);
  };
  const recolor = ({ body, accent, rim, floor: floorColor, dark }: StageColors) => {
    floorLook?.recolor(dark, floorColor);
    const scheme = dark ? "dark" : "light";
    pieces.forEach((piece, i) => {
      // Accent pieces take the token gloss unless they name a finish of their own.
      const named = piece.finish ?? (piece.tone === "body" ? bodyFinish : undefined);
      // A piece in a colour of its own takes its own copy of its finish's material.
      if (piece.color) {
        ownMaterials.get(i)?.dispose();
        const own = (named ? materials.of(named[scheme]) : materials.accent).clone();
        paint(own, piece.color);
        ownMaterials.set(i, own);
        meshes[i].material = own;
        return;
      }
      if (!named) return;
      const finish = named[scheme];
      const material = materials.of(finish);
      paint(material, finishes[finish].color ?? (piece.tone === "body" ? body : accent));
      meshes[i].material = material;
    });
    paint(materials.accent, accent);
    pulseDrawing?.setColor(accent);
    const lead = finishes[bodyFinish[scheme]];
    lights.recolor({ rim: lead.rimLight ?? rim, rimStrength: lead.rimStrength ?? 1, floor: floorColor, dark });
  };
  recolor(colors);

  let drawnAt: number | undefined;
  let size = "";
  const fit = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const ratio = Math.min(window.devicePixelRatio, 2);
    const next = `${width}x${height}@${ratio}`;
    if (!width || !height || next === size) return false;
    size = next;
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    floorLook?.resize(width * ratio, height * ratio);
    if (bleed) {
      // The camera frames the frame; the canvas is that frame widened on each
      // side, drawn as an off-centre window onto the same view.
      const frameWidth = width / (1 + bleed.left + bleed.right);
      const frameHeight = height / (1 + bleed.top + bleed.bottom);
      camera.aspect = frameWidth / frameHeight;
      camera.setViewOffset(frameWidth, frameHeight, -bleed.left * frameWidth, -bleed.top * frameHeight, width, height);
    } else camera.aspect = width / height;
    camera.updateProjectionMatrix();
    return true;
  };
  fit();

  const render = (time: number) => {
    drawnAt = time;
    pieces.forEach((piece, i) => {
      const mesh = meshes[i];
      const { position = [0, 0, 0], rotation = [0, 0, 0], quaternion, scale = [1, 1, 1] } = piece.pose(time);
      mesh.position.set(...position);
      if (quaternion) mesh.quaternion.set(...quaternion);
      else mesh.rotation.set(...rotation);
      // A drag's turn goes on top of the pose, about the scene's own axes.
      if (drag) mesh.quaternion.premultiply(drag.turns[i]);
      mesh.scale.set(...scale);
      if (piece.morph && mesh.morphTargetInfluences) mesh.morphTargetInfluences[0] = piece.morph.amount(time);
      if (floor && piece.castsShadow) mesh.castShadow = piece.castsShadow(time);
    });
    shadows.place(time);
    if (pulseDrawing && pulses) pulseDrawing.update(pulses(), (piece) => meshes[piece].position, time);
    renderer.render(scene, camera);
    report?.();
  };

  const resize = () => {
    if (fit() && drawnAt !== undefined) render(drawnAt);
  };

  const dispose = () => {
    ownMaterials.forEach((material) => material.dispose());
    meshes.forEach((mesh) =>
      mesh.children.forEach((child) => {
        if (!(child instanceof Mesh)) return;
        child.geometry.dispose();
        (child.material as MeshPhysicalMaterial).map?.dispose();
        (child.material as MeshPhysicalMaterial).dispose();
      }),
    );
    drag?.dispose();
    hover?.dispose();
    detachClick?.();
    pulseDrawing?.dispose();
    shadows.dispose();
    floorLook?.dispose();
    lights.dispose();
    geometries.dispose();
    materials.dispose();
    environment.dispose();
    pmrem.dispose();
    renderer.dispose();
  };

  return { render, resize, recolor, dispose };
}
