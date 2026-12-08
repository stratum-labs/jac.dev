"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "motion/react";

import { type OverheadLayout, OverheadScene } from "@/marketing/Models/ProviderStage/overhead/OverheadScene";
import type { ProviderScene, SceneKit } from "@/marketing/Models/ProviderStage/providerScene";
import { SceneTag } from "@/marketing/Models/ProviderStage/SceneTag";
import { useNamedModel } from "@/marketing/Models/useNamedModel";
import { modelMarks } from "@/marketing/providers/modelMarks";
import { modelProviders } from "@/marketing/providers/modelProviders";
import { cssToRgb } from "@/ui/graphics/cssToRgb";
import { ArtPrints } from "@/ui/graphics/prints/ArtPrints";
import { resolveToken } from "@/ui/graphics/resolveToken";
import { rgbString } from "@/ui/graphics/rgbString";
import { distanceField } from "@/ui/graphics/sdf/distanceField";
import {
  SolidStage,
  type StageTones,
} from "@/ui/graphics/SolidStage/SolidStage";
import type { SchemeFinish, StageTrack } from "@/ui/graphics/SolidStage/stageTypes";
import { useStageTrack } from "@/ui/graphics/SolidStage/tracking/useStageTrack";
import { color } from "@/ui/tokens/color.stylex";

const tones: StageTones = {
  body: color.figure,
  accent: color.figureAccent,
  rim: color.accentGlow,
};
const blackPlastic: SchemeFinish = {
  light: "black-plastic-sage",
  dark: "black-plastic-sage",
};
const art = modelProviders.map(({ id }) => {
  const Art = modelMarks[id];
  return <Art key={id} />;
});

/**
 * The kit the stickers are made from, once their marks are drawn: hand
 * `onReady` to `ArtPrints`, and `kit` turns up when the canvases do. The paper
 * is the stickers' rim colour: paper you can hold stays white on a dark page too.
 */
function useStickerKit() {
  const [kit, setKit] = useState<SceneKit>();
  const onReady = useCallback((canvases: ReadonlyArray<HTMLCanvasElement>) => {
    const paperColor = cssToRgb(resolveToken(document.documentElement, color.stickerRim));
    setKit({ art: canvases, fields: canvases.map(distanceField), paper: rgbString(paperColor), paperColor });
  }, []);
  return { kit, onReady };
}

/**
 * Which sticker tags show, and where: the one under the pointer, and the
 * chosen one beside it unless the pointer is on that same sticker. Whichever
 * model is labelled is named to the copy beside the stage, so its words follow.
 */
function useDeskLabels(scene: ProviderScene | undefined, track: StageTrack | undefined) {
  const pointed = scene?.tag();
  const pin = scene?.pinned?.();
  const pinned = pin && pin.piece !== pointed?.piece ? pin : undefined;
  const { name } = useNamedModel();
  const named = pin?.model ?? pointed?.model;
  useEffect(() => name(named), [name, named]);
  return {
    pointed: pointed && track?.pieces[pointed.piece] ? { tag: pointed, piece: track.pieces[pointed.piece] } : undefined,
    pinned: pinned && track?.pieces[pinned.piece] ? { tag: pinned, piece: track.pieces[pinned.piece] } : undefined,
    pieces: track?.pieces ?? [],
  };
}

/**
 * The desk seen from above, built once the stickers are drawn and kept as the
 * copy moves, its stickers sliding aside: built anew only for another frame
 * shape, which needs another camera, or when motion is reduced, since a stage
 * held still can't show them slide.
 */
function useOverheadScene(kit: SceneKit | undefined, layout: OverheadLayout): OverheadScene | undefined {
  const reduced = Boolean(useReducedMotion());
  const [builtFor, setBuiltFor] = useState(layout);
  if (layout !== builtFor && (layout.aspect !== builtFor.aspect || reduced)) setBuiltFor(layout);
  const scene = useMemo(() => kit && new OverheadScene(kit, builtFor), [kit, builtFor]);
  useEffect(() => scene?.relayout(layout), [scene, layout]);
  return scene;
}

type ProviderStageProps = {
  /** The frame's shape and where the copy lies over it, as the page lays it out. */
  layout: OverheadLayout;
};

/**
 * The providers' stickers on a desk, drawn once the marks are: the marks
 * drawn and cut to shape, then the desk built from them, told what the
 * pointer is over, and labelled as it says.
 */
export function ProviderStage({ layout }: ProviderStageProps) {
  const { kit, onReady } = useStickerKit();
  const scene: ProviderScene | undefined = useOverheadScene(kit, layout);
  // The desk is the page in either scheme: no lit pool on a dark page, so nothing marks where the desk ends.
  const floor = useMemo(() => scene && ({ ...scene.floor, dark: "unseen" } as const), [scene]);
  const [track, keepTrack] = useStageTrack();
  const { pointed, pinned, pieces } = useDeskLabels(scene, track);
  const onTrack = (next: StageTrack) => {
    keepTrack(next);
    scene?.hover(scene.modelOf(next.hovered));
  };
  const select = scene?.select;
  const onPick = (piece: number) => {
    const model = scene?.modelOf(piece);
    if (select && model !== undefined) select(model);
  };
  return (
    <>
      <ArtPrints art={art} ink={color.figure} share={0.8} onReady={onReady} />
      {scene && (
        <SolidStage
          pieces={scene.pieces}
          view={scene.view}
          floor={floor}
          aspect={scene.aspect}
          bleed={scene.bleed}
          stillAt={scene.stillAt}
          label={scene.label}
          tones={tones}
          bodyFinish={blackPlastic}
          onTrack={onTrack}
          onPick={select ? onPick : undefined}
        >
          {/* Always a layer, even empty: the stage keeps one canvas whether or not a label shows. */}
          <>
            {pinned && <SceneTag tag={pinned.tag} piece={pinned.piece} pieces={pieces} />}
            {pointed && <SceneTag tag={pointed.tag} piece={pointed.piece} pieces={pieces} />}
          </>
        </SolidStage>
      )}
    </>
  );
}
