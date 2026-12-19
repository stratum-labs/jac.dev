import { cssToRgb } from "@/ui/graphics/cssToRgb";
import { resolveToken } from "@/ui/graphics/resolveToken";
import { meshPieces } from "@/ui/graphics/SolidStage/meshPieces";
import type { StagePiece, StageTones } from "@/ui/graphics/SolidStage/SolidStage";
import type { Stage, StageColors } from "@/ui/graphics/SolidStage/Stage";
import type { SchemeFinish, StageBleed, StageFloor, StagePulse, StageView } from "@/ui/graphics/SolidStage/stageTypes";
import type { StageTracker } from "@/ui/graphics/SolidStage/tracking/StageTracker";
import { color } from "@/ui/tokens/color.stylex";

/** What a runner builds and how it reports back. Callbacks are read when they happen, so they may close over the latest render. */
export type StageRunnerOptions = {
  pieces: ReadonlyArray<StagePiece>;
  view: StageView;
  floor?: StageFloor;
  bleed?: StageBleed;
  label: string;
  tones: StageTones;
  bodyFinish: SchemeFinish;
  /** Seconds into the motion to hold when motion is reduced. */
  stillAt: number;
  /** Grid cells per axis when meshing each solid. */
  resolution: number;
  /** Motion is reduced: the stage holds its still frame and redraws only when turned or recoloured. */
  reduced: boolean;
  onShown: () => void;
  tracker?: StageTracker;
  pulses?: () => ReadonlyArray<StagePulse>;
  onPick?: (piece: number) => void;
};

/** The most motion one frame plays, in milliseconds: three frames at 60 a second. */
const LONGEST_FRAME_MS = 50;

/**
 * Runs one stage on a canvas, from first sight to unmount. It builds the stage
 * once the canvas comes within a screen of the viewport, so a stage far down
 * the page costs nothing at load; animates it while on screen, or holds its
 * still frame when motion is reduced; keeps its drawing buffer fitted to the
 * canvas; and recolours it when the colour scheme changes. Leaves the marks
 * `solid-stage:shown` and `solid-stage:mesh` for performance tooling.
 */
export class StageRunner {
  private stage: Stage | undefined;
  private frame = 0;
  /** Milliseconds of motion played: poses count from the loop's first frame, so motion that plays once starts where it should. */
  private played = 0;
  /** When the loop last drew, if it is running. */
  private lastFrameAt: number | undefined;
  private shown = false;
  private disposed = false;
  private readonly scheme = window.matchMedia("(prefers-color-scheme: dark)");
  private readonly approach: IntersectionObserver;
  private readonly visibility: IntersectionObserver;
  private readonly sizing: ResizeObserver;

  /**
   * Starts watching for the canvas to come near the viewport; the stage builds then.
   *
   * @param canvas The canvas the stage draws on.
   * @param options What to build, and who hears when it draws, moves or is picked.
   */
  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly options: StageRunnerOptions,
  ) {
    this.visibility = new IntersectionObserver(([entry]) => this.animateWhile(entry.isIntersecting));
    this.sizing = new ResizeObserver(() => this.stage?.resize());
    this.approach = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        this.approach.disconnect();
        void this.build();
      },
      // Half a screen of lead: enough to build before it scrolls in, near enough that a stage a screen below the fold waits.
      { rootMargin: "50% 0px" },
    );
    this.approach.observe(canvas);
  }

  /** Stops everything: observers, the loop and listeners, and frees the stage. Safe before it has built. */
  dispose() {
    this.disposed = true;
    this.approach.disconnect();
    cancelAnimationFrame(this.frame);
    this.visibility.disconnect();
    this.sizing.disconnect();
    this.scheme.removeEventListener("change", this.repaint);
    this.stage?.dispose();
  }

  private async build() {
    const { pieces, resolution, label } = this.options;
    const [{ Stage }, meshed] = await Promise.all([import("@/ui/graphics/SolidStage/Stage"), this.mesh(pieces, resolution, label)]);
    if (this.disposed || !meshed) return;
    const { view, bodyFinish, floor, bleed, reduced, tracker, pulses, onPick } = this.options;
    const stage = new Stage(this.canvas, meshed, view, this.readColors(), {
      bodyFinish,
      floor,
      bleed,
      draggable: window.matchMedia("(pointer: fine)").matches,
      // The loop redraws a moving stage anyway; a still one redraws per turn.
      onDrag: () => reduced && this.drawStill(),
      tracker,
      pulses,
      instant: reduced,
      onPick,
    });
    // Kept only once compiled: three.js still polls the programs until then, so one disposed sooner is freed here.
    await stage.compile();
    if (this.disposed) return stage.dispose();
    this.stage = stage;
    // Draw the opening frame at once, before it scrolls into view, so it is ready when it does.
    if (reduced) this.drawStill();
    else {
      this.stage.render(0);
      this.markShown();
      this.visibility.observe(this.canvas);
    }
    this.sizing.observe(this.canvas);
    this.scheme.addEventListener("change", this.repaint);
  }

  private async mesh(pieces: ReadonlyArray<StagePiece>, resolution: number, label: string) {
    const start = performance.now();
    const meshed = await meshPieces(pieces, resolution, () => this.disposed);
    performance.measure("solid-stage:mesh", { start, detail: label });
    return meshed;
  }

  private animateWhile(onScreen: boolean) {
    cancelAnimationFrame(this.frame);
    this.lastFrameAt = undefined;
    if (onScreen && !this.options.reduced) this.frame = requestAnimationFrame(this.loop);
  }

  private readonly loop = (now: number) => {
    // Each frame plays at most LONGEST_FRAME_MS, so a stalled frame slows the motion rather than skipping it, and time off screen plays none.
    this.played += Math.min(now - (this.lastFrameAt ?? now), LONGEST_FRAME_MS);
    this.lastFrameAt = now;
    this.stage?.render(this.played / 1000);
    this.markShown();
    this.frame = requestAnimationFrame(this.loop);
  };

  private drawStill() {
    this.stage?.render(this.options.stillAt);
    this.markShown();
  }

  private markShown() {
    if (this.shown || !this.stage) return;
    this.shown = true;
    performance.mark("solid-stage:shown", { detail: this.options.label });
    this.options.onShown();
  }

  private readonly repaint = () => {
    this.stage?.recolor(this.readColors());
    if (this.options.reduced) this.drawStill();
  };

  private readColors(): StageColors {
    const { tones } = this.options;
    const read = (token: string) => cssToRgb(resolveToken(this.canvas, token));
    return { body: read(tones.body), accent: read(tones.accent), rim: read(tones.rim), floor: read(tones.floor ?? color.figureFloor), dark: this.scheme.matches };
  }
}
