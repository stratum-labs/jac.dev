import type { Vec3 } from "@/ui/graphics/solid-stage/stage-types";

/**
 * How a rubber ball slumps once most of its air is gone: it sinks to about
 * seven tenths of its height; the bottom of its skin presses flat on the
 * floor; its sides bulge out, most of all low down where its weight pushes;
 * its top caves in on one side, where the skin buckles first; the rest of the
 * skin settles into lumps, and folds into a few creases where it buckled.
 * All as shares of the ball's radius.
 */
const HEIGHT = 0.68;
const PATCH = 0.07;
const BULGE = 0.15;
const DENT = 0.42;
const DENT_REACH = (52 * Math.PI) / 180;
const LUMP = 0.05;
const CREASE = 0.045;

const smoothstep = (from: number, to: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/**
 * Where each point of a ball's skin ends up once the ball has gone flat: a
 * ball of `radius` centred on the origin, the floor under it at -`radius`
 * (y up), its top caving in around the direction `dent`. Points a little
 * inside or outside the skin, as in a seam's groove, keep their depth. Nothing
 * goes below the floor, and the flattened underside stays on it.
 */
export function deflate(radius: number, dent: Vec3 = [-0.3, 0.75, 0.9]): (point: Vec3) => Vec3 {
  const dentLength = Math.hypot(...dent);
  const toward = dent.map((c) => c / dentLength);
  return ([x, y, z]) => {
    const r = Math.hypot(x, y, z) || 1e-9;
    const d = [x / r, y / r, z / r];
    // How far up the round ball the point was, from 0 at its foot to 1 at its top.
    const up = (d[1] + 1) / 2;
    const above = Math.max(0, (up - PATCH) / (1 - PATCH));
    const spread = 1 + BULGE * Math.sin(Math.PI * Math.min(1, up * 1.15)) ** 0.6;

    let nx = d[0] * radius * spread;
    let nz = d[2] * radius * spread;
    let ny = -radius + 2 * radius * HEIGHT * above;

    // The cave-in: strongest at its centre, gone at its edge.
    const angle = Math.acos(Math.min(1, d[0] * toward[0] + d[1] * toward[1] + d[2] * toward[2]));
    const caved = angle < DENT_REACH ? (1 - angle / DENT_REACH) ** 2 * (3 - 2 * (1 - angle / DENT_REACH)) : 0;
    ny -= DENT * radius * caved;
    nx *= 1 - 0.12 * caved;
    nz *= 1 - 0.12 * caved;

    // Lumps, broad and finer, and creases: narrow folds where the slack skin
    // buckled, deepest across the upper half. None on the flat underside.
    const skin = smoothstep(0.15, 0.35, up);
    const broad = Math.sin(3.1 * d[0] + 1.3) * Math.sin(2.7 * d[2] + 0.4) + 0.6 * Math.sin(3.7 * d[1] + 2.1 * d[0] + 0.8);
    const fine = 0.45 * Math.sin(6.3 * d[0] - 4.1 * d[2] + 2.2) * Math.sin(5.7 * d[1] + 3.3 * d[2]);
    const fold = (a: number, b: number, c: number, phase: number) => (1 - Math.abs(Math.sin(a * d[0] + b * d[1] + c * d[2] + phase))) ** 6;
    const creases = (fold(4.2, 1.1, 2.3, 0.6) + fold(-2.4, 1.6, 4.6, 1.9) + 0.7 * fold(3.1, -2.2, -3.4, 0.2)) * smoothstep(0.35, 0.7, up);
    const lump = radius * skin * (LUMP * (broad + fine) - CREASE * creases);
    // The groove or bump the point had off the skin, carried with it.
    const off = r - radius;
    nx += d[0] * (lump + off);
    nz += d[2] * (lump + off);
    ny += d[1] * (0.6 * lump + off);
    return [nx, Math.max(ny, -radius), nz];
  };
}
