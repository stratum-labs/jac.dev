import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";

import { chooseDrops } from "../../../scripts/floorDrop/chooseDrops";
import { floorDropSource } from "../../../scripts/floorDrop/floorDropSource";

test("the baked floor drop is current: rerun `bun run bake:drop` after changing the scene's layout or the bake", () => {
  const committed = readFileSync(new URL("../../../src/site/floorScene/floorDrop.ts", import.meta.url), "utf8");
  expect(floorDropSource(chooseDrops())).toBe(committed);
});
