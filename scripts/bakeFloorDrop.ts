import { writeFileSync } from "node:fs";

import { chooseDrops } from "./floorDrop/chooseDrops";
import { floorDropSource } from "./floorDrop/floorDropSource";

const OUT = new URL("../src/site/floorScene/floorDrop.ts", import.meta.url).pathname;

writeFileSync(OUT, floorDropSource(chooseDrops()));
