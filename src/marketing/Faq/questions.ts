/** One question and its answer, as plain text: the answer is also published as structured data. */
export type Question = { question: string; answer: string };

/** The FAQ, in the order it reads. The first opens by default. */
export const questions: ReadonlyArray<Question> = [
  {
    question: "What is JAC?",
    answer:
      "JAC is an agent SDK for building AI agents and AI products in Python, with TypeScript in preview. Give your agents tools, run them on any OpenAI-compatible model provider, and stream every step (thinking, tool calls, and results) to your UI as typed events. Agents run in your own code, not on an agent platform, and hosted tools add web search, page fetching, and YouTube transcripts with one API key.",
  },
  {
    question: "How is JAC different from agent platforms and other SDKs?",
    answer:
      "Agent platforms host your agents and keep their state on their side. JAC is a library: your agents run in your own code, and JAC holds no session state, so each run takes the conversation in and hands back the turns it adds, for you to keep where you choose. JAC works with any model provider through the client you pass, and streams every step as typed, labeled events your UI can render as they arrive.",
  },
  {
    question: "Do I need an API key to use the SDK?",
    answer:
      "No. The SDK and your own tools work without one. A JAC key is only for the hosted built-in tools (search, fetch, and watch), which bill per call.",
  },
  {
    question: "Which models does it support?",
    answer:
      "Anything you can reach through a client that implements chat.completions.create: OpenAI, OpenRouter, Together, Groq, vLLM, Ollama, and more. JAC never loads a model key for you; you pass the client.",
  },
  {
    question: "What is the client tool bridge?",
    answer:
      "It lets your agent execute tools in your app, even when the agent runs in the cloud. The run yields a client_tool event and waits; your app does the work and sends the result back, and the run carries on. The default timeout is 240 seconds.",
  },
  {
    question: "What counts as a billable request?",
    answer:
      "One hosted tool call: a search, a page fetch, or a video transcript. Model tokens are billed by your model provider, not by JAC. Every turn of a run reports the tokens and cost so far.",
  },
  {
    question: "Is there a TypeScript SDK?",
    answer:
      "The TypeScript package is in preview, with the same agents, tools, and events. The quick start shows its planned shape.",
  },
];
