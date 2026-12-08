/**
 * The tool calls table's loop, a frame each: the calls land one by one, then
 * a pointer opens one to see what it handed back, then another. `landed` is
 * how many have come back; `point` the call the pointer is on, `open` the one
 * opened, and `click` the frame it's clicked.
 */
export const toolCallsTimeline: ReadonlyArray<{ landed: number; open?: string; point?: string; click?: boolean }> = [
  { landed: 0 },
  { landed: 1 },
  { landed: 2 },
  { landed: 3 },
  { landed: 3, point: "search" },
  { landed: 3, point: "search", open: "search", click: true },
  { landed: 3, point: "search", open: "search" },
  { landed: 3, point: "search", open: "search" },
  { landed: 3, point: "watch", open: "search" },
  { landed: 3, point: "watch", open: "watch", click: true },
  { landed: 3, point: "watch", open: "watch" },
  { landed: 3, point: "watch", open: "watch" },
];
