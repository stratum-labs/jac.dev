import { deskCamera } from "@/marketing/models/scenes/desk/desk-camera";
import { tossStickers } from "@/marketing/models/scenes/desk/toss-stickers";
import { DeskStickers } from "@/marketing/models/scenes/desk/desk-stickers";
import type { ProviderScene, SceneKit, SceneTag } from "@/marketing/models/scenes/provider-scene";
import type { StagePiece } from "@/ui/graphics/solid-stage/solid-stage";
import type { Vec3 } from "@/ui/graphics/vector/vec3";
import { stickerPiece } from "@/marketing/models/scenes/stickers/sticker-piece";
import { stickerSize } from "@/marketing/models/scenes/stickers/sticker-size";

/** The hero's frame shape. */
const ASPECT = 1.3;
const TARGET: Vec3 = [0, 0, 0.15];
/** Close enough that the stickers are large, far enough that every one is in frame. */
const VIEW = deskCamera(TARGET, ASPECT, 1.05);
/**
 * The canvas spills past its frame as the hero's does: well into the copy on
 * the left, a little above and below, so a sticker slid toward an edge fades
 * rather than being cut off. On the right the frame meets the page's edge.
 */
const BLEED = { left: 0.6, right: 0, top: 0.15, bottom: 0.15 };
/** Real stickers, about 7 cm across, in desk units. */
const DESK_STICKER = 0.68;
/**
 * How far a sticker reaches from its middle, each way, for knocking into another.
 * Larger than real, so the marks still read on a desk seen this low.
 */
const STICKER_SIZE = DESK_STICKER * 1.3;
const REACH = (stickerSize.width / 2 + stickerSize.border) * STICKER_SIZE * 0.82;

/** How hard the scene presses a chosen sticker down, as a tap would: seconds to spring back. */
const PRESS_TAKES = 0.16;
/** When the first sticker is chosen for you, seconds after the scene starts. */
const OPENS = 1.0;
/** Where the stickers are tossed: round the middle of the frame, where the camera looks, deeper than wide since the desk recedes, close enough that some overlap. */
const TOSS = { spread: [0.62, 0.7] as const, spacing: 0.27, seed: 7 };

/**
 * The bare desk, seen closer in through a wider lens so it recedes as a real
 * one does, with the providers' stickers lying about it. Each carries a tag
 * naming its model and the provider it goes through: pointing at one shows
 * its tag while you do; clicking one chooses it, and its tag stays up until
 * another is chosen. The first is chosen as the scene opens. Slide one with a
 * fingertip and it swings round the spot you pressed, nudging aside any it
 * runs into. One sticker per model, so a sticker's index is its model's.
 */
export class DeskScene implements ProviderScene {
  readonly pieces: ReadonlyArray<StagePiece>;
  readonly view = VIEW;
  readonly aspect = ASPECT;
  readonly bleed = BLEED;
  readonly floor = { height: 0, reach: 4, shadow: 0.2 };
  readonly label =
    "Provider stickers lying about a desk; pointing at one shows its model and provider, clicking one keeps that tag up, and sliding one about nudges the others aside.";
  readonly stillAt = OPENS + 0.5;
  private readonly stickers: DeskStickers;
  /** The model whose tag stays up, and the one under the pointer, if any. */
  private chosen = 0;
  private pointed: number | undefined;

  constructor(kit: SceneKit) {
    const spots = tossStickers(kit.art.length, VIEW, { centre: [TARGET[0], TARGET[2]], aspect: ASPECT, size: STICKER_SIZE, ...TOSS });
    this.stickers = new DeskStickers(spots, { reach: REACH, view: VIEW, aspect: ASPECT, bleed: BLEED });
    this.pieces = kit.art.map((_, i): StagePiece => ({
      ...stickerPiece(kit, i),
      pickable: true,
      pull: this.stickers.pullFor(i),
      pose: (time) => this.stickers.clock.pose(i, time),
    }));
    this.choose(0, OPENS);
  }

  readonly modelOf = (piece: number | undefined) => (piece !== undefined && piece < this.pieces.length ? piece : undefined);

  readonly hover = (model: number | undefined) => {
    this.pointed = model;
  };

  readonly select = (model: number) => this.choose(model, this.stickers.clock.now);

  /** The pointer's sticker is named while it's there. */
  readonly tag = (): SceneTag | undefined => (this.pointed === undefined ? undefined : { piece: this.pointed, model: this.pointed });

  /** The chosen one's name stays up throughout, once the scene has opened. */
  readonly pinned = (): SceneTag | undefined => (this.stickers.clock.now >= OPENS ? { piece: this.chosen, model: this.chosen } : undefined);

  /** Chosen, a sticker is pressed down once under the finger, as you'd tap it. */
  private choose(model: number, now: number) {
    this.chosen = model;
    this.stickers.pressDown(model, now, PRESS_TAKES);
  }
}
