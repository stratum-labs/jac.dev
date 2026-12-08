/**
 * Model families and the providers JAC runs them through, via any
 * OpenAI-compatible `chat.completions` client.
 */
export const modelProviders = [
  { id: "claude", name: "Claude", via: "OpenRouter" },
  { id: "openai", name: "GPT", via: "OpenAI API" },
  { id: "muse", name: "Muse", via: "Meta Model API" },
  { id: "gemini", name: "Gemini", via: "OpenAI-compatible API" },
  { id: "grok", name: "Grok", via: "xAI API" },
  { id: "mistral", name: "Mistral", via: "La Plateforme" },
  { id: "deepseek", name: "DeepSeek", via: "DeepSeek API" },
  { id: "qwen", name: "Qwen", via: "DashScope" },
  { id: "kimi", name: "Kimi", via: "Kimi API" },
  { id: "glm", name: "GLM", via: "Z.ai API" },
  { id: "ollama", name: "Ollama", via: "localhost:11434" },
  { id: "lmstudio", name: "LM Studio", via: "localhost:1234" },
  { id: "thinkingmachines", name: "Inkling", via: "Tinker API" },
  { id: "openrouter", name: "OpenRouter", via: "300+ models" },
  { id: "huggingface", name: "Hugging Face", via: "Inference Endpoints" },
] as const;

export type ModelProvider = (typeof modelProviders)[number];
