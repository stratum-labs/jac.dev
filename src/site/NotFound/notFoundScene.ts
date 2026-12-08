import { createFloorScene } from "@/site/floorScene/floorScene";
import type { SchemeFinish } from "@/ui/graphics/SolidStage/stageTypes";

/**
 * Someone dropped the ball, and it was a dud: black plastic up front, old cast
 * iron and chipped cream enamel behind, and a ball that goes flat once it stops.
 */
const blackPlastic: SchemeFinish = { light: "black-plastic-sage", dark: "black-plastic-sage" };
/** The iron runs lighter and more reflective on a dark page, so it doesn't sink into it. */
const castIron: SchemeFinish = { light: "cast-iron", dark: "cast-iron-lit" };
const chippedPaint: SchemeFinish = { light: "chipped-paint", dark: "chipped-paint" };

/**
 * The 404's figure: the jacks already down, and the ball dropped in, which bounces, rolls and goes flat.
 */
export const notFoundScene = createFloorScene({
  finishes: [blackPlastic, castIron, chippedPaint],
  drop: "ball",
  ball: "deflating",
  label: "Three jacks on the floor and a dropped ball, bouncing to a stop in front of them and going flat.",
});
