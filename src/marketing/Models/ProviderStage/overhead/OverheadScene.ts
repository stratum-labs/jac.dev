import { DeskStickers } from "@/marketing/Models/ProviderStage/desk/DeskStickers";
import { type FrameRect, scatterStickers } from "@/marketing/Models/ProviderStage/overhead/scatterStickers";
import type { ProviderScene, SceneKit, SceneTag } from "@/marketing/Models/ProviderStage/providerScene";
import type { ScenePose } from "@/marketing/Models/ProviderStage/SceneClock";
import { stickerPiece } from "@/marketing/Models/ProviderStage/stickers/stickerPiece";
import { stickerSize } from "@/marketing/Models/ProviderStage/stickers/stickerSize";
import { fromFrame } from "@/ui/graphics/SolidStage/camera/fromFrame";
import { orbitView } from "@/ui/graphics/SolidStage/camera/orbitView";
import type { StagePiece } from "@/ui/graphics/SolidStage/SolidStage";
import type { StageBleed, StageFloor, StageView } from "@/ui/graphics/SolidStage/stageTypes";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";

/** The frame the desk is seen in: its width over its height, and where the copy lies over it, if it does. */
export type OverheadLayout = { aspect: number; clear?: FrameRect };

/** How the desk is seen from above, and how its stickers are sized and spread. */
const overheadConfig = {
  /** Degrees above the desk the camera looks down from: nearly overhead, short of straight down so the stickers' edges show. */
  elevation: 72,
  /** Degrees the camera swings round from straight in front: none, so the stickers' rows run across the screen. */
  azimuth: 0,
  /** The lens's vertical field of view, in degrees: a little perspective, as a photo taken from a step back. */
  fov: 24,
  /** How much of the desk the frame shows across where the camera looks, in desk units. */
  span: 10,
  /** The share of the desk in sight, less what the copy covers, that the stickers cover between them. */
  cover: 0.47,
  /** How far apart two stickers' middles lie at the least, in sticker widths: a gap of about half a sticker between neighbours. */
  spacing: 1.45,
  /** How far a sticker reaches from its middle each way, for knocking into another, in half its width. */
  reach: 0.82,
  /**
   * How far the canvas spills past the frame on each side, as shares of the
   * frame's width (left, right) and height (top, bottom), fading out as it
   * goes: a sticker slid to the edge softens away rather than being cut off.
   * The sides stay inside the page's narrowest gutter.
   */
  bleed: { left: 0.025, right: 0.025, top: 0.1, bottom: 0.14 },
  /** How far past the frame the floor catches shadows, as a share of the frame's reach. */
  floorReach: 1.2,
  seed: 11,
  /** How hard the scene presses a chosen sticker down, as a tap would: seconds to spring back. */
  pressTakes: 0.16,
  /** When the first sticker is chosen for you, seconds after the scene starts. */
  opens: 1.0,
  /** How much smaller the stickers are tried, each time they don't all fit round the copy, and how many times before giving up. */
  shrink: { by: 0.9, tries: 8 },
  /** Seconds the stickers take to slide to their new spots when the copy moves, as the page resizes. */
  relayTakes: 0.6,
} as const;

/** Where the stickers lie, and how far each reaches from its middle, for one place of the copy. */
type Spread = { spots: ScenePose[]; reach: number };

/**
 * The providers' stickers lying about the desk, seen from nearly overhead
 * across a frame as wide as the section: spread over all of it but where the
 * copy lies, each sized so they cover the same share of the desk whatever the
 * frame's shape. Pointing at one shows its tag, clicking one keeps it up,
 * and sliding one nudges the others. When the copy moves, they slide aside.
 */
export class OverheadScene implements ProviderScene {
  /** One sticker per model, in the providers' order. */
  readonly pieces: ReadonlyArray<StagePiece>;
  /** The camera looking down on the desk, from far enough back that the frame spans `overheadConfig.span` across. */
  readonly view: StageView;
  /** The frame's shape, width over height, as the page lays it out. */
  readonly aspect: number;
  /** How far the canvas spills past the frame, fading out, so stickers at its edge soften away. */
  readonly bleed: StageBleed = overheadConfig.bleed;
  /** The desk, unseen on a light page, catching the stickers' shadows out past the frame's corners. */
  readonly floor: StageFloor;
  /** What the picture shows, for assistive tech. */
  readonly label =
    "Provider stickers lying about a desk, seen from above; pointing at one shows its model and provider, clicking one keeps that tag up, and sliding one about nudges the others aside.";
  /** Seconds into the scene to hold when motion is reduced: just after the first sticker is chosen. */
  readonly stillAt = overheadConfig.opens + 0.5;
  private readonly stickers: DeskStickers;
  private readonly count: number;
  /** Where the copy lies over the frame, as the stickers were last laid out round it. */
  private clear: FrameRect | undefined;
  /** The model whose tag stays up, and the one under the pointer, if any. */
  private chosen = 0;
  private pointed: number | undefined;

  /**
   * @param kit Each model's mark drawn and cut to shape, and the paper they are printed on.
   * @param layout The frame's shape and where the copy lies over it.
   */
  constructor(kit: SceneKit, { aspect, clear }: OverheadLayout) {
    const { elevation, azimuth, fov, span } = overheadConfig;
    this.aspect = aspect;
    this.count = kit.art.length;
    this.clear = clear;
    this.view = orbitView({ target: [0, 0, 0], distance: span / aspect / (2 * Math.tan((fov * Math.PI) / 360)), elevation, azimuth, fov });
    const { spots, reach } = this.spread(clear);
    this.stickers = new DeskStickers(spots, { reach, view: this.view, aspect, bleed: this.bleed });
    this.floor = { height: 0, reach: OverheadScene.frameReach(this.view, aspect) * overheadConfig.floorReach, shadow: 0.2 };
    this.pieces = kit.art.map((_, i): StagePiece => ({
      ...stickerPiece(kit, i),
      pickable: true,
      pull: this.stickers.pullFor(i),
      pose: (time) => this.stickers.clock.pose(i, time),
    }));
    this.choose(0, overheadConfig.opens);
  }

  /** The model sticker `piece` stands for: the same index, since there is one sticker per model. */
  readonly modelOf = (piece: number | undefined) => (piece !== undefined && piece < this.pieces.length ? piece : undefined);

  /** Told which sticker the pointer is over, if any, so its tag can show. */
  readonly hover = (model: number | undefined) => {
    this.pointed = model;
  };

  /** Chooses `model`'s sticker: presses it down and keeps its tag up. */
  readonly select = (model: number) => this.choose(model, this.stickers.clock.now);

  /** The pointer's sticker is named while it's there. */
  readonly tag = (): SceneTag | undefined => (this.pointed === undefined ? undefined : { piece: this.pointed, model: this.pointed });

  /** The chosen one's name stays up throughout, once the scene has opened. */
  readonly pinned = (): SceneTag | undefined => (this.stickers.clock.now >= overheadConfig.opens ? { piece: this.chosen, model: this.chosen } : undefined);

  /**
   * Lays the stickers out anew round where the copy now lies, each sliding to
   * its new spot and size. A layout for another frame shape is ignored: the
   * camera is set for this one, so that takes a new scene.
   */
  relayout({ aspect, clear }: OverheadLayout) {
    if (aspect !== this.aspect || OverheadScene.sameRect(clear, this.clear)) return;
    this.clear = clear;
    const { spots, reach } = this.spread(clear);
    this.stickers.relay(spots, reach, this.stickers.clock.now, overheadConfig.relayTakes);
  }

  /**
   * Where the stickers lie round the copy at `clear`, each sized so that
   * together they cover `overheadConfig.cover` of the desk left in sight, or
   * smaller, a step at a time, where that leaves no room for them all.
   */
  private spread(clear: FrameRect | undefined): Spread {
    const { spacing, reach, seed, shrink } = overheadConfig;
    let width = OverheadScene.stickerWidth(this.view, this.aspect, clear, this.count);
    for (let tries = 0; tries < shrink.tries; tries++, width *= shrink.by) {
      const size = width / (stickerSize.width + 2 * stickerSize.border);
      const options = { aspect: this.aspect, clear, size, reach: (width / 2) * reach, spacing: width * spacing, seed };
      const spots = scatterStickers(this.count, this.view, options);
      if (spots) return { spots, reach: options.reach };
    }
    throw new Error(`The ${this.count} stickers don't fit round the copy, even at ${shrink.by}^${shrink.tries} of their size.`);
  }

  /** Chosen, a sticker is pressed down once under the finger, as you'd tap it. */
  private choose(model: number, now: number) {
    this.chosen = model;
    this.stickers.pressDown(model, now, overheadConfig.pressTakes);
  }

  /** How wide each of `count` stickers is, in desk units, for them to cover `cover` of the desk in sight clear of the copy. */
  private static stickerWidth(view: StageView, aspect: number, clear: FrameRect | undefined, count: number): number {
    const corners = OverheadScene.frameCorners(view, aspect);
    const area = Math.abs(corners.reduce((sum, [x, , z], i) => sum + x * corners[(i + 1) % 4][2] - corners[(i + 1) % 4][0] * z, 0)) / 2;
    const covered = clear ? (clear.right - clear.left) * (clear.bottom - clear.top) : 0;
    return Math.sqrt((overheadConfig.cover * area * (1 - covered)) / count);
  }

  /** How far from where the camera looks the frame's farthest corner lies on the desk. */
  private static frameReach(view: StageView, aspect: number): number {
    const corners = OverheadScene.frameCorners(view, aspect);
    return Math.max(...corners.map(([x, , z]) => Math.hypot(x - view.target[0], z - view.target[2])));
  }

  /** Where the frame's four corners land on the desk, going round. */
  private static frameCorners(view: StageView, aspect: number): Vec3[] {
    return ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as const).map((corner) => fromFrame(view, aspect, corner));
  }

  /** Whether two places of the copy are the same, none being the same as none. */
  private static sameRect(first: FrameRect | undefined, second: FrameRect | undefined): boolean {
    if (!first || !second) return first === second;
    return first.left === second.left && first.right === second.right && first.top === second.top && first.bottom === second.bottom;
  }
}
