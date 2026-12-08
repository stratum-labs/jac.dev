import type { Fall } from "./Fall";
import { fallRules } from "./fallRules";
import { fitToScene } from "./fitToScene";
import { landingRules } from "./landingRules";
import { simulateLanding } from "./simulateLanding";

/**
 * The fall `seed` gives `jack`, fitted to the scene, if it keeps every rule
 * in `landingRules` and `fallRules`.
 *
 * @param jack Which of `floorSceneLayout.jacks` it is for.
 */
export function usableFall(jack: number, seed: number): Fall | undefined {
  const landing = simulateLanding(jack, seed);
  if (!landingRules.every((rule) => rule(landing))) return undefined;
  const fall = fitToScene(landing);
  return fallRules.every((rule) => rule(fall)) ? fall : undefined;
}
