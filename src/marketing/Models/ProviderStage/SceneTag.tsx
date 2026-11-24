import type { SceneTag as Tag } from "@/marketing/Models/ProviderStage/providerScene";
import { modelProviders } from "@/marketing/providers/modelProviders";
import { Pinned } from "@/ui/annotate/Pinned";
import { TickerTag } from "@/ui/annotate/TickerTag";
import type { TrackedPiece } from "@/ui/graphics/SolidStage/stageTypes";
import { pieceBounds } from "@/ui/graphics/SolidStage/tracking/pieceBounds";

/** The agent's tag hung from the top left of a sticker, naming its model and the provider it goes through. */
export function SceneTag({ tag, piece }: { tag: Tag; piece: TrackedPiece }) {
  const { left, top } = pieceBounds(piece);
  const provider = modelProviders[tag.model];
  return (
    <Pinned x={left} y={top} align="bottom-left">
      {provider ? <TickerTag label={provider.name} detail={`via ${provider.via}`} caps={false} /> : <TickerTag label="agent" />}
    </Pinned>
  );
}
