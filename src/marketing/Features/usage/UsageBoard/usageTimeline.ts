/**
 * The usage page's loop, a frame each: the live run logging a turn at a time
 * (`logged` turns so far), its row landing with the first and updating in
 * place with each after, lit while `fresh`; then, once its last turn ends
 * the run, a pointer opening its log to see each turn and who pays. `point`
 * is what the pointer is on, `click` the frame it clicks, `open` whether the
 * log is open.
 */
export const usageTimeline: ReadonlyArray<{
  logged: number;
  fresh?: boolean;
  point?: string;
  click?: boolean;
  open?: boolean;
}> = [
  { logged: 0 },
  { logged: 1, fresh: true },
  { logged: 2, fresh: true },
  { logged: 3, fresh: true },
  { logged: 3, point: "run-run_8f2c" },
  { logged: 3, point: "run-run_8f2c", click: true, open: true },
  { logged: 3, point: "finished", open: true },
  { logged: 3, point: "finished", open: true },
];
