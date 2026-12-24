import type { ModelProvider } from "@/marketing/providers/modelProviders";

/**
 * How each provider's client is made: its OpenAI-compatible base URL (none
 * for OpenAI's own). Open-weight models are
 * reached on their makers' own APIs, so none reads as tied to one host. The agent names its model,
 * one the provider serves; only the client handed to the run changes.
 */
const clients: Record<
  ModelProvider["id"],
  { baseUrl?: string }
> = {
  claude: {
    baseUrl: "https://openrouter.ai/api/v1",
  },
  openai: {
  },
  muse: {
    baseUrl: "https://api.meta.ai/v1",
  },
  gemini: {
    baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai/",
  },
  grok: {
    baseUrl: "https://api.x.ai/v1",
  },
  mistral: {
    baseUrl: "https://api.mistral.ai/v1",
  },
  deepseek: {
    baseUrl: "https://api.deepseek.com",
  },
  qwen: {
    baseUrl: "https://dashscope-intl.aliyuncs.com/compatible-mode/v1",
  },
  kimi: {
    baseUrl: "https://api.moonshot.ai/v1",
  },
  glm: {
    baseUrl: "https://api.z.ai/api/paas/v4/",
  },
  ollama: {
    baseUrl: "http://localhost:11434/v1",
  },
  // LM Studio's docs show only the base URL; the client needs some key, which LM Studio ignores.
  lmstudio: {
    baseUrl: "http://localhost:1234/v1",
  },
  thinkingmachines: {
    baseUrl:
      "https://tinker.thinkingmachines.dev/services/tinker-prod/oai/api/v1",
  },
  openrouter: {
    baseUrl: "https://openrouter.ai/api/v1",
  },
  huggingface: {
    baseUrl: "https://your-endpoint.endpoints.huggingface.cloud/v1/",
  },
};

/** Where OpenAI's own client points when given no base URL. */
const OPENAI_BASE_URL = "https://api.openai.com/v1";

const baseUrlOf = (provider: ModelProvider["id"]) =>
  clients[provider].baseUrl ?? OPENAI_BASE_URL;

/** The client line in one line, for code in a sentence: `client = AsyncOpenAI(base_url="…")`. */
export function clientLine(provider: ModelProvider["id"]): string {
  return `client = ${clientCall(provider)}`;
}

/** The client made in one call, for code in a sentence: `AsyncOpenAI(base_url="…")`. */
function clientCall(provider: ModelProvider["id"]): string {
  return `AsyncOpenAI(base_url="${baseUrlOf(provider)}")`;
}
