import { deskCamera } from "@/marketing/models/scenes/desk/desk-camera";
import { deskScatter } from "@/marketing/models/scenes/desk/desk-scatter";
import { slidingStickers } from "@/marketing/models/scenes/desk/sliding-stickers";
import type { SceneBuilder } from "@/marketing/models/scenes/provider-scene";
import { SceneClock } from "@/marketing/models/scenes/scene-clock";
import type { StagePiece } from "@/ui/graphics/solid-stage/solid-stage";
import type { Vec3 } from "@/ui/graphics/solid-stage/stage-types";
import { slap } from "@/marketing/models/scenes/stickers/slap";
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
const SLAP = 0.16;
const OPENS = 1.0;

/**
 * The bare desk, seen closer in through a wider lens so it recedes as a real
 * one does, with the providers' stickers lying about it. Each carries a tag
 * naming its model and the provider it goes through: pointing at one shows
 * its tag while you do; clicking one chooses it, and its tag stays up until
 * another is chosen. The first is chosen as the scene opens. Slide one with a
 * fingertip and it swings round the spot you pressed, nudging aside any it
 * runs into.
 */
export const createDeskScene: SceneBuilder = (kit) => {
  const count = kit.art.length;
  // Tossed round the middle of the frame, where the camera looks, deeper
  // than wide since the desk recedes; close enough that some overlap.
  const spots = deskScatter(count, VIEW, {
    centre: [TARGET[0], TARGET[2]],
    spread: [0.62, 0.7],
    aspect: ASPECT,
    spacing: 0.27,
    size: STICKER_SIZE,
    seed: 7,
  });
  const sliding = slidingStickers(spots, {
    reach: REACH,
    view: VIEW,
    aspect: ASPECT,
    bleed: BLEED,
  });
  const clock = new SceneClock(spots.map((_, i) => sliding.lies(i)));

  let chosen = -1;
  let pointed = -1;
  // Chosen, it's pressed down once under the finger, as you'd tap it.
  const choose = (model: number, now: number) => {
    chosen = model;
    const lies = clock.moveOf(model);
    clock.change(model, now, slap(lies, now, SLAP));
    clock.change(model, now + SLAP, () => lies);
  };
  choose(0, OPENS);

  return {
    pieces: kit.art.map((_, i): StagePiece => ({
      ...stickerPiece(kit, i),
      pickable: true,
      pull: sliding.slide(clock, i),
      pose: (time) => clock.pose(i, time),
    })),
    view: VIEW,
    aspect: ASPECT,
    bleed: BLEED,
    floor: { height: 0, reach: 4, shadow: 0.2 },
    label:
      "Provider stickers lying about a desk; pointing at one shows its model and provider, clicking one keeps that tag up, and sliding one about nudges the others aside.",
    stillAt: OPENS + 0.5,
    modelOf: (piece) => (piece >= 0 && piece < count ? piece : -1),
    hover: (model) => {
      pointed = model;
    },
    select: (model) => choose(model, clock.now),
    // The pointer's sticker is named while it's there; the chosen one's name stays up throughout.
    tag: () => (pointed >= 0 ? { piece: pointed, model: pointed } : undefined),
    pinned: () => (clock.now >= OPENS ? { piece: chosen, model: chosen } : undefined),
  };
};
