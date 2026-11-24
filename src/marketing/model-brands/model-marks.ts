import type { ComponentType } from "react";

import type { ModelProvider } from "@/sdk/model-providers";
import { ClaudeMark } from "@/ui/icons/claude-mark";
import { DeepseekMark } from "@/ui/icons/deepseek-mark";
import { GeminiMark } from "@/ui/icons/gemini-mark";
import { HuggingfaceMark } from "@/ui/icons/huggingface-mark";
import { KimiMark } from "@/ui/icons/kimi-mark";
import { MetaMark } from "@/ui/icons/meta-mark";
import { LmstudioMark } from "@/ui/icons/lmstudio-mark";
import { MistralMark } from "@/ui/icons/mistral-mark";
import { OllamaMark } from "@/ui/icons/ollama-mark";
import { OpenaiMark } from "@/ui/icons/openai-mark";
import { OpenrouterMark } from "@/ui/icons/openrouter-mark";
import { QwenMark } from "@/ui/icons/qwen-mark";
import { ThinkingMachinesMark } from "@/ui/icons/thinking-machines-mark";
import { ZaiMark } from "@/ui/icons/zai-mark";

/** The artwork printed on each model's sticker. */
export const modelMarks: Record<ModelProvider["id"], ComponentType<{ size?: number }>> = {
  claude: ClaudeMark,
  openai: OpenaiMark,
  muse: MetaMark,
  gemini: GeminiMark,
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
