import { expect, type Page } from "@playwright/test";

import { type LongTask, recordLongTasks } from "./recordLongTasks";
import { recordFrames } from "./recordFrames";
import { recordShaderLinks, type ShaderLink } from "./recordShaderLinks";
import { stageMarks } from "./stageMarks";

/**
 * How the hero's stage opened, in milliseconds: when it first drew and how
 * long its solids took to mesh; the shader programs it linked after that
 * first draw, each compiled while it moved; and, over the opening window,
 * the programs any canvas linked, the largest gap between frames and the
 * slowest 5%, and the long tasks. Poses follow the clock, so the largest gap
 * is the drop's largest skip.
 */
export type HeroEntry = {
  shownAt: number;
  meshMs: number;
  lateCompiles: number;
  linksInWindow: number;
  largestGap: number;
  gapP95: number;
  longTasks: number;
  longestTask: number;
};

const HERO = /^Three jacks/;
/** The opening window, in milliseconds from the first draw: the jacks drop and the ball rolls in for two seconds, with a second to spare. */
const OPENING_WINDOW = 3000;

/** Loads the home page, waits out the hero's opening window, and measures how it opened. */
export async function measureHeroEntry(page: Page): Promise<HeroEntry> {
  const [links, frames, longTasks] = [await recordShaderLinks(page), await recordFrames(page), await recordLongTasks(page)];
  await page.goto("/");
  await expect.poll(async () => (await heroMark(page))?.shownAt, { timeout: 30_000 }).toBeDefined();
  const { shownAt, meshMs } = (await heroMark(page))!;
  const end = shownAt! + OPENING_WINDOW;
  await page.waitForFunction((until) => performance.now() > until, end, { timeout: 30_000 });
  const within = (at: number) => at >= shownAt! && at <= end;
  return {
    shownAt: shownAt!,
    meshMs: meshMs!,
    lateCompiles: (await links()).filter((link: ShaderLink) => HERO.test(link.canvas) && link.at > shownAt!).length,
    linksInWindow: (await links()).filter((link) => within(link.at)).length,
    ...frameGaps((await frames()).filter(within)),
    ...longTasksIn((await longTasks()).filter((task: LongTask) => within(task.startTime))),
  };
}

async function heroMark(page: Page) {
  return (await stageMarks(page)).find((mark) => HERO.test(mark.label));
}

function frameGaps(frames: number[]) {
  const gaps = frames.slice(1).map((at, i) => at - frames[i]).sort((first, second) => first - second);
  return { largestGap: gaps.at(-1) ?? 0, gapP95: gaps[Math.floor(gaps.length * 0.95)] ?? 0 };
}

function longTasksIn(tasks: LongTask[]) {
  return { longTasks: tasks.length, longestTask: Math.max(0, ...tasks.map((task) => task.duration)) };
}
