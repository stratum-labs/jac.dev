/**
 * What the site must stay within, measured against the production build.
 * Times are milliseconds. Raise a budget only with a reason in the change.
 */
export const budgets = {
  /** From navigation to a visible 3D stage's first frame. */
  firstDraw: 2500,
  /** Meshing every solid of one stage, spread over tasks. */
  mesh: 600,
  /** The longest the main thread may be blocked at once while the page loads. */
  longTask: 200,
  /** From scrolling toward a stage below the fold to its first frame. */
  drawOnApproach: 2000,
  /** Steady frame interval while a stage animates: median, and the slowest 5%. */
  frameMedian: 20,
  frameP95: 34,
  /** The docs' ⌘K search: from the click to every page listed, the first time (the index already loaded while the page was idle); from a keystroke to its results; from a hover or an arrow key to that result's preview. */
  cmdK: { firstOpen: 50, results: 50, preview: 50 },
  /** How far a page may shift as it loads and scrolls, as the browser scores layout shift (CLS): the sum of every shift the reader didn't cause. None: every page measures 0 today. */
  layoutShift: 0,
  /** Lighthouse category scores, 0 to 1. */
  lighthouse: { performance: 0.9, accessibility: 1, "best-practices": 1, seo: 1 },
} as const;
