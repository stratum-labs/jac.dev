import { bakeConfig } from "./bake-config";
import type { Fall } from "./fall";
import { usableFall } from "./usable-fall";

/** The first seed whose fall for `jack` keeps clear of every fall already `chosen`. */
function firstClearFall(jack: number, chosen: ReadonlyArray<Fall>, banned: ReadonlySet<string>): Fall | undefined {
  for (let seed = 1; seed <= bakeConfig.seeds; seed++) {
    if (banned.has(`${jack}:${seed}`)) continue;
    const fall = usableFall(jack, seed);
    if (fall && !chosen.some((other) => fall.touches(other))) return fall;
  }
  return undefined;
}

/**
 * A fall for every jack, in `floorSceneLayout.jacks` order, that never comes
 * near another, the waiting ball, or the ball rolling in. Jacks are given
 * their falls in `bakeConfig.order`, each the first seed that keeps clear of
 * those before it; a set that crosses the rolling ball is tried again without
 * the fall that hit it.
 */
export function chooseDrops(): Fall[] {
  const banned = new Set<string>();
  for (;;) {
    const chosen: Fall[] = [];
    for (const jack of bakeConfig.order) {
      const fall = firstClearFall(jack, chosen, banned);
      if (!fall) throw new Error(`No seed up to ${bakeConfig.seeds} gives jack ${jack} a fall that keeps clear of the others`);
      chosen.push(fall);
    }
    const opens = Math.min(...chosen.map((fall) => fall.firstSeenAt));
    const hit = chosen.find((fall) => fall.touchesRollingBall(opens));
    if (!hit) return chosen.sort((a, b) => a.jack - b.jack);
    banned.add(`${hit.jack}:${hit.seed}`);
  }
}
