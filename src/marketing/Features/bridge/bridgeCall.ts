/** The client tool call: a string replace in a file open in the connected app. */
export const bridgeCall = {
  // The edited line, split around the string being replaced.
  prefix: "const timeout = ",
  before: "5_000",
  after: "30_000",
  suffix: ";",
};
