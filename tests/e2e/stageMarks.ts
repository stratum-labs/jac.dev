import type { Page } from "@playwright/test";

/** One 3D stage's timings, from the marks `SolidStage` leaves: when it first drew and how long its solids took to mesh. */
export type StageMark = { label: string; shownAt?: number; meshMs?: number };

/** Every stage that has drawn or meshed so far on the page, by its accessible label. */
export async function stageMarks(page: Page): Promise<StageMark[]> {
  return page.evaluate(() => {
    const marks = new Map<string, { label: string; shownAt?: number; meshMs?: number }>();
    const entry = (label: string) => marks.get(label) ?? marks.set(label, { label }).get(label)!;
    for (const shown of performance.getEntriesByName("solid-stage:shown"))
      entry(String((shown as PerformanceMark).detail)).shownAt ??= shown.startTime;
    for (const mesh of performance.getEntriesByName("solid-stage:mesh"))
      entry(String((mesh as PerformanceMeasure).detail)).meshMs ??= mesh.duration;
    return [...marks.values()];
  });
}
