/** How the run's log words its finished events: each turn's by its number, and the last turn's, which ends the run. Sample data. */
export const finishedRun = {
  label: "Run finished",
  turnLabel: (turn: number) => `Turn ${turn}`,
};
