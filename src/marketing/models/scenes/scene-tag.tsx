import { pieceBounds } from "@/marketing/hero/agents/piece-bounds";
import { RelayTag } from "@/marketing/hero/agents/relay-tag";
import type { SceneTag as Tag } from "@/marketing/models/scenes/provider-scene";
import { modelProviders } from "@/sdk/model-providers";
import { Pinned } from "@/ui/annotate/pinned";
import type { TrackedPiece } from "@/ui/graphics/solid-stage/stage-types";

/** The agent's tag hung from the top left of a sticker, naming its model and the provider it goes through. */
export function SceneTag({ tag, piece }: { tag: Tag; piece: TrackedPiece }) {
  const { left, top } = pieceBounds(piece);
  const provider = tag.model >= 0 ? modelProviders[tag.model] : undefined;
  return (
    <Pinned x={left} y={top} align="bottom-left">
      <RelayTag
        name="agent"
        note={provider && { note: provider.name, detail: `via ${provider.via}`, status: "said" }}
      />
    </Pinned>
  );
}
