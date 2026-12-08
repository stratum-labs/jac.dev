/** A video the watch tool took in: its title, channel and length, and its transcript stamped by time. */
export type WatchedVideo = {
  title: string;
  channel: string;
  duration: string;
  transcript: ReadonlyArray<{ at: string; line: string }>;
};

/** What the watch tool hands back for the sample run's video. Sample data. */
export const watchedVideo: WatchedVideo = {
  title: "What's new in asyncio for Python 3.13",
  channel: "PyCon US",
  duration: "18:04",
  transcript: [
    { at: "0:42", line: "as_completed is finally an async iterator…" },
    { at: "6:15", line: "Queue.shutdown closes a queue for good…" },
  ],
};
