import { modelColors } from "@/marketing/providers/modelColors";
import type { ModelProvider } from "@/marketing/providers/modelProviders";

/** A model's brand colour as CSS, at `alpha`: for tinting what stands for it. */
export function modelTint(id: ModelProvider["id"], alpha = 1): string {
  const [r, g, b] = modelColors[id].map((value) => Math.round(value * 255));
  return `rgb(${r} ${g} ${b} / ${alpha})`;
}
