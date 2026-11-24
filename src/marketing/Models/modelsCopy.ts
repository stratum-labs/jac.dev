/**
 * The lead's closing words given over to code: the words before, the words
 * that go ("without touching your agent"), what reads in their place before
 * the chosen model's one client line, and the words after.
 */
export type LeadSwapCopy = {
  before: string;
  words: string;
  leadIn: string;
  after: string;
};

/**
 * The models section's words: its title, and its lead in parts, for the
 * words saying the agent stays the same to give way to the one client line
 * that changes.
 */
export const modelsCopy = {
  title: "Pass any client that speaks chat.completions",
  leadSwap: {
    before: "Use any OpenAI API compatible provider and the models they serve. Swap providers ",
    words: "without touching your agent",
    leadIn: "with one line, ",
    after: ", and get tokens and cost back on every finished run.",
  } satisfies LeadSwapCopy,
};
