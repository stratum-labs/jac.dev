import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";

import { chooseDrops } from "../../scripts/floor-drop/choose-drops";
import { floorDropSource } from "../../scripts/floor-drop/floor-drop-source";

test("the baked floor drop is current: rerun `bun run bake:drop` after changing the scene's layout or the bake", () => {
  const committed = readFileSync(new URL("../../src/site/floor-scene/floor-drop.ts", import.meta.url), "utf8");
  expect(floorDropSource(chooseDrops())).toBe(committed);
});
