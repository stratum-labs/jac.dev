import { writeFileSync } from "node:fs";

import { chooseDrops } from "./floor-drop/choose-drops";
import { floorDropSource } from "./floor-drop/floor-drop-source";

const OUT = new URL("../src/site/floor-scene/floor-drop.ts", import.meta.url).pathname;

writeFileSync(OUT, floorDropSource(chooseDrops()));
