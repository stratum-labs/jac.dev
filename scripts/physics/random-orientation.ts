import type { Q } from "./mat3";

/** A uniformly random orientation. */
export function randomOrientation(rand: () => number): Q {
  const [u, v, w] = [rand(), rand(), rand()];
  return [
    Math.sqrt(1 - u) * Math.sin(2 * Math.PI * v),
    Math.sqrt(1 - u) * Math.cos(2 * Math.PI * v),
    Math.sqrt(u) * Math.sin(2 * Math.PI * w),
    Math.sqrt(u) * Math.cos(2 * Math.PI * w),
  ];
}
