import { landingRun } from "@/marketing/features/usage/landing-run";

/**
 * The usage page's loop, a frame each: a run going, its finished event
 * landing as a row (lit while `fresh`), then a pointer opening the run's log
 * to see what it did and who pays. `point` is what the pointer is on,
 * `click` the frame it clicks, `open` whether the log is open.
 */
export const usageScript: ReadonlyArray<{
  landed: boolean;
  fresh?: boolean;
  point?: string;
  click?: boolean;
  open?: boolean;
}> = [
  { landed: false },
  { landed: true, fresh: true },
  { landed: true, fresh: true },
  { landed: true, point: `run-${landingRun.id}` },
  { landed: true, point: `run-${landingRun.id}`, click: true, open: true },
  { landed: true, point: "finished", open: true },
  { landed: true, point: "finished", open: true },
  { landed: true, point: "finished", open: true },
];
