"use client";

import { type ReactNode, useEffect, useRef } from "react";
import type * as stylex from "@stylexjs/stylex";
import { useReducedMotion } from "motion/react";

import { TopLayer } from "@/ui/annotate/top-layer";
import { cssRgb } from "@/ui/graphics/css-rgb";
import { resolveToken } from "@/ui/graphics/resolve-token";
import type { Sdf } from "@/ui/graphics/sdf/sdf";
import { meshPieces } from "@/ui/graphics/solid-stage/mesh-pieces";
import { StageCanvas } from "@/ui/graphics/solid-stage/stage-canvas";
import { color } from "@/ui/tokens/color.stylex";
import type { Stage, StageColors } from "@/ui/graphics/solid-stage/stage";
import type {
  ContactShadow,
  DragTurn,
  Morph,
  PiecePrint,
  PiecePull,
  PieceTone,
  Pose,
  SchemeFinish,
  StageBleed,
  StageFloor,
  StageTrack,
  StagePulse,
  SrgbColor,
  StageView,
  Vec3,
} from "@/ui/graphics/solid-stage/stage-types";

/**
 * Colour tokens (such as `color.ink`) for the two materials, the light that
 * rims them, and the floor they stand on (`color.figureFloor` if left out).
 */
export type StageTones = { body: string; accent: string; rim: string; floor?: string };

/** One solid on the stage, what it is made of, and where it is at any moment (seconds). */
export type StagePiece = {
  solid: Sdf;
  /** Half the side of a cube centred on the origin that holds the solid. */
  extent: number;
  tone: PieceTone;
  pose: (time: number) => Pose;
  /** The shadow it casts on the floor at any moment (seconds), if it sits on one. */
  shadow?: (time: number) => ContactShadow;
  /** This piece's own finish: for a body piece, in place of the stage's `bodyFinish`; for an accent piece, in place of the token gloss. */
  finish?: SchemeFinish;
  /** How a mouse drag turns it: any way (the default), or only about the vertical. */
  drag?: DragTurn;
  /** A shape its surface moves toward over time, if it changes shape. */
  morph?: Morph;
  /** Whether it casts its shadow on the floor at any moment (seconds); always, if left out. */
  castsShadow?: (time: number) => boolean;
  /** Points in its own space that `onTrack` follows on screen, such as the ends of its arms. */
  anchors?: ReadonlyArray<Vec3>;
  /** A picture printed on it, such as a label or a decal. */
  print?: PiecePrint;
  /** Its own colour (sRGB), in place of its tone's: say, a brand's. */
  color?: SrgbColor;
  /** What a mouse drag on it does in place of turning it, for a piece that moves by its own rules, such as a lid. */
  pull?: PiecePull;
  /** Grid cells per axis when meshing it, in place of the stage's: for a part whose fine edges need more. */
  resolution?: number;
  /** Whether clicking (or tapping) it is reported through the stage's `onPick`. */
  pickable?: boolean;
};

type SolidStageProps = {
  /** Module-level constants: a new array or view each render rebuilds the stage. */
  pieces: ReadonlyArray<StagePiece>;
  view: StageView;
  /** The floor the pieces stand on, if any: it catches the key light's shadows. A module-level constant. */
  floor?: StageFloor;
  /**
   * How far the canvas reaches past the frame, if it does, fading to nothing
   * at its edges: for a scene that should seem to carry on past its box, so
   * nothing is cut off at a border. A module-level constant.
   */
  bleed?: StageBleed;
  /** Accessible description of the picture. */
  label: string;
  tones: StageTones;
  /** The body material's finish by colour scheme. */
  bodyFinish?: SchemeFinish;
  /** Width over height. */
  aspect?: number;
  /** Seconds into the motion to hold when motion is reduced. Poses count from when the stage first appears. */
  stillAt?: number;
  /** Grid cells per axis when meshing each solid: higher is smoother and slower. */
  resolution?: number;
  /** Called once the first frame is drawn, so a stand-in can make way for it. */
  onShown?: () => void;
  /**
   * Called with where every piece is on screen, which one the pointer is
   * over and which one is held, whenever any of it may have changed: as
   * often as every frame while things move. Giving it turns on hovering.
   */
  onTrack?: (track: StageTrack) => void;
  /**
   * Pulses of light on the floor under pieces, one per new id: say, each
   * time an agent calls a tool. Giving it, even empty, lets the stage pulse;
   * it needs a floor.
   */
  pulses?: ReadonlyArray<StagePulse>;
  /** Called with a pickable piece when it is clicked or tapped. Read when it happens, so a new function never rebuilds the stage. */
  onPick?: (piece: number) => void;
  /**
   * Drawn over the frame and laid out against it, above everything else on
   * the page, letting the pointer through: annotations placed from `onTrack`.
   */
  children?: ReactNode;
  xstyle?: stylex.StyleXStyles;
};

const GLOSS: SchemeFinish = { light: "gloss", dark: "gloss" };

/**
 * Glossy 3D solids, lit like a studio product shot, each moving by its own
 * pose. With a mouse, dragging a piece turns just that piece, and it stays
 * where it is let go; touch scrolls the page as usual. three.js loads in its own chunk after
 * hydration; the loop runs only while the canvas is on screen, and everything
 * holds still when motion is reduced.
 */
export function SolidStage({
  pieces,
  view,
  floor,
  bleed,
  label,
  tones,
  bodyFinish = GLOSS,
  aspect = 1,
  stillAt = 2.2,
  resolution = 96,
  onShown,
  onTrack,
  pulses,
  onPick,
  children,
  xstyle,
}: SolidStageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  // Read when the first frame lands, so a new callback never rebuilds the stage.
  const onShownRef = useRef(onShown);
  const onTrackRef = useRef(onTrack);
  const tracking = Boolean(onTrack);
  // Read by the stage each frame, so changing them never rebuilds it.
  const pulsesRef = useRef(pulses ?? []);
  const pulsing = pulses !== undefined;
  const onPickRef = useRef(onPick);
  const picking = onPick !== undefined;
  const stageRef = useRef<Stage>(undefined);
  useEffect(() => {
    onShownRef.current = onShown;
    onTrackRef.current = onTrack;
    pulsesRef.current = pulses ?? [];
    onPickRef.current = onPick;
  });
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let stage: Stage | undefined;
    let frame = 0;
    // Poses count time from when the stage first appears, so motion that plays
    // once (a drop, a settle) starts where it should.
    let start = 0;
    let disposed = false;

    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    const readColors = (): StageColors => ({
      body: cssRgb(resolveToken(canvas, tones.body)),
      accent: cssRgb(resolveToken(canvas, tones.accent)),
      rim: cssRgb(resolveToken(canvas, tones.rim)),
      floor: cssRgb(resolveToken(canvas, tones.floor ?? color.figureFloor)),
      dark: scheme.matches,
    });
    const mouse = window.matchMedia("(pointer: fine)");

    let shown = false;
    // Marked for performance tooling: when each stage first drew, and how long its solids took to mesh.
    const drawn = () => {
      if (shown || !stage) return;
      shown = true;
      performance.mark("solid-stage:shown", { detail: label });
      onShownRef.current?.();
    };
    const loop = (now: number) => {
      start ||= now;
      stage?.render((now - start) / 1000);
      drawn();
      frame = requestAnimationFrame(loop);
    };
    const still = () => {
      stage?.render(stillAt);
      drawn();
    };
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !reduced) frame = requestAnimationFrame(loop);
    });
    const sizing = new ResizeObserver(() => stage?.resize());
    const repaint = () => {
      stage?.recolor(readColors());
      if (reduced) still();
    };

    const build = async () => {
      const [{ createStage }, scenePieces] = await Promise.all([
        import("@/ui/graphics/solid-stage/stage"),
        (async () => {
          const meshing = performance.now();
          const meshed = await meshPieces(pieces, resolution, () => disposed);
          performance.measure("solid-stage:mesh", { start: meshing, detail: label });
          return meshed;
        })(),
      ]);
      if (disposed || !scenePieces) return;
      stage = createStage(canvas, scenePieces, view, readColors(), {
        bodyFinish,
        floor,
        bleed,
        draggable: mouse.matches,
        // The loop redraws a moving stage anyway; a still one redraws per turn.
        onDrag: () => {
          if (reduced) still();
        },
        onTrack: tracking ? (track) => onTrackRef.current?.(track) : undefined,
        pulses: pulsing ? () => pulsesRef.current : undefined,
        instant: Boolean(reduced),
        onPick: picking ? (piece) => onPickRef.current?.(piece) : undefined,
      });
      stageRef.current = stage;
      // Draw the opening frame at once, before it scrolls into view, so it is ready when it does.
      if (reduced) still();
      else {
        stage.render(0);
        drawn();
        visibility.observe(canvas);
      }
      sizing.observe(canvas);
      scheme.addEventListener("change", repaint);
    };
    // Built once within a screen of the viewport: a stage far down the page costs nothing at load.
    const approach = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        approach.disconnect();
        void build();
      },
      { rootMargin: "100% 0px" },
    );
    approach.observe(canvas);

    return () => {
      disposed = true;
      approach.disconnect();
      cancelAnimationFrame(frame);
      visibility.disconnect();
      sizing.disconnect();
      scheme.removeEventListener("change", repaint);
      stage?.dispose();
      stageRef.current = undefined;
    };
  }, [pieces, view, floor, bleed, tones, bodyFinish, stillAt, resolution, reduced, tracking, pulsing, picking, label]);


  return (
    <StageCanvas
      canvasRef={canvasRef}
      frameRef={frameRef}
      label={label}
      aspect={aspect}
      bleed={bleed}
      layer={children ? <TopLayer over={frameRef}>{children}</TopLayer> : undefined}
      xstyle={xstyle}
    />
  );
}
