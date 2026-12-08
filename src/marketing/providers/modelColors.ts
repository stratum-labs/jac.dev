import type { ModelProvider } from "@/marketing/providers/modelProviders";
import type { SrgbColor } from "@/ui/graphics/SolidStage/stageTypes";

const hex = (value: string): SrgbColor => [0, 2, 4].map((at) => parseInt(value.slice(1 + at, 3 + at), 16) / 255) as unknown as SrgbColor;

/** Each model's brand colour, as near as one colour gets: what its pieces are moulded in. */
export const modelColors: Record<ModelProvider["id"], SrgbColor> = {
  claude: hex("#D97757"),
  openai: hex("#0D0D0D"),
  muse: hex("#0866FF"),
  gemini: hex("#8E75B2"),
  grok: hex("#000000"),
  mistral: hex("#FA520F"),
  deepseek: hex("#4D6BFE"),
  qwen: hex("#615CED"),
  kimi: hex("#1783FF"),
  glm: hex("#27272A"),
  ollama: hex("#F2F2F2"),
  lmstudio: hex("#4338CA"),
  thinkingmachines: hex("#31373D"),
  openrouter: hex("#5B6474"),
  huggingface: hex("#FFD21E"),
};
