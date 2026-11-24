"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { useNamedModel } from "@/marketing/models/use-named-model";
import { createDeskScene } from "@/marketing/models/scenes/desk/desk-scene";
import type { SceneKit } from "@/marketing/models/scenes/provider-scene";
import { SceneTag } from "@/marketing/models/scenes/scene-tag";
import { modelMarks } from "@/marketing/model-brands/model-marks";
import { modelProviders } from "@/sdk/model-providers";
import { cssRgb } from "@/ui/graphics/css-rgb";
import { ArtPrints } from "@/ui/graphics/prints/art-prints";
import { resolveToken } from "@/ui/graphics/resolve-token";
import { distanceField } from "@/ui/graphics/sdf/distance-field";
import {
  SolidStage,
  type StageTones,
} from "@/ui/graphics/solid-stage/solid-stage";
import type {
  SchemeFinish,
  StageTrack,
} from "@/ui/graphics/solid-stage/stage-types";
import { useStageTrack } from "@/ui/graphics/solid-stage/tracking/use-stage-track";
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
 * The providers' stickers on a desk, drawn once the marks are: the marks
 * drawn and cut to shape, then the desk built from them, told what the
 * pointer is over, and labelled as it says.
 */
export function ProviderStage() {
  const [kit, setKit] = useState<SceneKit>();
  const scene = useMemo(() => kit && createDeskScene(kit), [kit]);
  // The desk is the page in either scheme: no lit pool on a dark page, so nothing marks where the desk ends.
  const stageFloor = useMemo(
    () => scene && ({ ...scene.floor, dark: "unseen" } as const),
    [scene],
  );
  const [track, keepTrack] = useStageTrack();
  const onReady = useCallback(
    async (canvases: ReadonlyArray<HTMLCanvasElement>) => {
      // Paper you can hold stays white on a dark page too: the stickers' rim, not their page-matched paper.
      const paperColor = cssRgb(
        resolveToken(document.documentElement, color.stickerRim),
      );
      const paper = paperColor.map((c) => Math.round(c * 255));
      setKit({
        art: canvases,
        fields: canvases.map(distanceField),
        paper: `rgb(${paper.join(" ")})`,
        paperColor,
      });
    },
    [],
  );
  const onTrack = useCallback(
    (next: StageTrack) => {
      keepTrack(next);
      scene?.hover(scene.modelOf(next.hovered), next.hovered);
    },
    [scene, keepTrack],
  );
  const select = scene?.select;
  const onPick = useCallback(
    (piece: number) => {
      const model = scene ? scene.modelOf(piece) : -1;
      if (select && model >= 0) select(model);
    },
    [scene, select],
  );
  const tag = scene?.tag();
  const tagged = tag && track?.pieces[tag.piece];
  // A chosen piece's label stays up beside the pointer's, unless the pointer is on that piece.
  const pin = scene?.pinned?.();
  const pinnedTag = pin && pin.piece !== tag?.piece ? pin : undefined;
  const pinnedPiece = pinnedTag && track?.pieces[pinnedTag.piece];
  // Whatever it labels, it names to the copy beside it, for copy that follows along.
  const { name: nameModel } = useNamedModel();
  const named = pin?.model ?? tag?.model ?? -1;
  useEffect(() => nameModel(named), [nameModel, named]);
  return (
    <>
      <ArtPrints art={art} ink={color.figure} share={0.8} onReady={onReady} />
      {scene && (
        <SolidStage
          pieces={scene.pieces}
          view={scene.view}
          floor={stageFloor}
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
            {pinnedTag && pinnedPiece && (
              <SceneTag tag={pinnedTag} piece={pinnedPiece} />
            )}
            {tag && tagged && <SceneTag tag={tag} piece={tagged} />}
          </>
        </SolidStage>
      )}
    </>
  );
}
