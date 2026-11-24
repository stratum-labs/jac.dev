import { featureAgents } from "@/marketing/features/agents/feature-agents";

/** The research chat: where the app runs, who's answering, when it was asked, what was asked, and the answer as it streams in. Sample data. */
export const researchChat = {
  address: "localhost:3000/chat",
  agent: featureAgents.research,
  sentAt: "Today 9:14 AM",
  question: "What changed in asyncio in 3.13?",
  // Code in an answer line is set off in backticks, as the model writes it.
  answer: [
    "Queues gained `shutdown()`, so producers can close them cleanly.",
    "`as_completed()` now works as an async iterator over tasks.",
    "Servers can `close_clients()` or `abort_clients()` on shutdown.",
  ],
  composer: "Ask a follow-up",
} as const;
