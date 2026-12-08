/** One frame of the cursor's tour once the run is done: the step it's on, whether that step's event is open, and whether this is the click that opens it. */
export type ChatInspection = { step: string; open: boolean; click: boolean };

/**
 * Once the run is done, the steps you'd open to see what's behind their
 * labels, a frame each: pointed at, clicked open, then held.
 */
export const chatInspections: ReadonlyArray<ChatInspection> = [
  { step: "whatsnew", open: false, click: false },
  { step: "whatsnew", open: true, click: true },
  { step: "whatsnew", open: true, click: false },
  { step: "talk", open: false, click: false },
  { step: "talk", open: true, click: true },
  { step: "talk", open: true, click: false },
];
