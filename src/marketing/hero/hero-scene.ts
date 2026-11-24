import { createFloorScene } from "@/site/floor-scene/floor-scene";
import type { SchemeFinish } from "@/ui/graphics/solid-stage/stage-types";

/**
 * The hero's set, in studio finishes: smoked plastic up front catching JAC's
 * sage, polished chrome as the classic metal jacks are, and black plastic.
 */
const blackPlastic: SchemeFinish = { light: "black-plastic-sage", dark: "black-plastic-sage" };
const chrome: SchemeFinish = { light: "chrome", dark: "chrome" };
const smokedPlastic: SchemeFinish = { light: "smoked-plastic", dark: "smoked-plastic" };

/** The hero's figure: the 404's jacks and ball, but the jacks are dropped, by a ball already down. */
export const heroScene = createFloorScene({
  finishes: [smokedPlastic, chrome, blackPlastic],
  drop: "jacks",
  ball: "lively",
  label: "Three jacks dropped onto the floor beside a ball, bouncing and tumbling to rest.",
});
