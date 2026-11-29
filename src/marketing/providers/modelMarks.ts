import type { ComponentType } from "react";

import type { ModelProvider } from "@/marketing/providers/modelProviders";
import { ClaudeMark } from "@/ui/icons/ClaudeMark";
import { DeepseekMark } from "@/ui/icons/DeepseekMark";
import { GeminiMark } from "@/ui/icons/GeminiMark";
import { GrokMark } from "@/ui/icons/GrokMark";
import { HuggingfaceMark } from "@/ui/icons/HuggingfaceMark";
import { KimiMark } from "@/ui/icons/KimiMark";
import { MetaMark } from "@/ui/icons/MetaMark";
import { LmstudioMark } from "@/ui/icons/LmstudioMark";
import { MistralMark } from "@/ui/icons/MistralMark";
import { OllamaMark } from "@/ui/icons/OllamaMark";
import { OpenaiMark } from "@/ui/icons/OpenaiMark";
import { OpenrouterMark } from "@/ui/icons/OpenrouterMark";
import { QwenMark } from "@/ui/icons/QwenMark";
import { ThinkingMachinesMark } from "@/ui/icons/ThinkingMachinesMark";
import { ZaiMark } from "@/ui/icons/ZaiMark";

/** The artwork printed on each model's sticker. */
export const modelMarks: Record<ModelProvider["id"], ComponentType<{ size?: number }>> = {
  claude: ClaudeMark,
  openai: OpenaiMark,
  muse: MetaMark,
  gemini: GeminiMark,
  grok: GrokMark,
  mistral: MistralMark,
  deepseek: DeepseekMark,
  qwen: QwenMark,
  kimi: KimiMark,
  glm: ZaiMark,
  ollama: OllamaMark,
  lmstudio: LmstudioMark,
  thinkingmachines: ThinkingMachinesMark,
  openrouter: OpenrouterMark,
  huggingface: HuggingfaceMark,
};
