import { styles } from "@/marketing/Features/agents/AgentAvatar.styles";
import { modelMarks } from "@/marketing/providers/modelMarks";
import type { ModelProvider } from "@/marketing/providers/modelProviders";
import { modelTint } from "@/marketing/providers/modelTint";
import { Tile } from "@/ui/primitives/Tile/Tile";

/** Its two sizes: the tile's side, its radius, and the mark's size inside it. */
const sizes = { sm: { tile: 18, radius: "sm", mark: 11 }, md: { tile: 24, radius: "md", mark: 14 } } as const;

/** An agent's picture: the mark of the model it runs on, on a tile tinted in that model's colour. */
export function AgentAvatar({ model, size = "md" }: { model: ModelProvider["id"]; size?: keyof typeof sizes }) {
  const Mark = modelMarks[model];
  return (
    <Tile aria-hidden size={sizes[size].tile} radius={sizes[size].radius} xstyle={styles.tint(modelTint(model, 0.16))}>
      <Mark size={sizes[size].mark} />
    </Tile>
  );
}
