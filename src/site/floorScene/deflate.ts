import type { Vec3 } from "@/ui/graphics/vector/Vec3";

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
/** The bulge's widest point, pushed below the middle where the weight is, and flattened so it spreads wide. */
const BULGE_LOW = 1.15;
const BULGE_FLAT = 0.6;
/** How much the cave-in draws the skin in toward the middle. */
const DENT_DRAWS_IN = 0.12;
/** Where the cave-in centres when none is given: up and toward the camera, a little to the left, where it shows. */
const DENT_TOWARD: Vec3 = [-0.3, 0.75, 0.9];
/** How far up the ball, from 0 at its foot to 1 at its top, lumps fade in, and then creases. */
const LUMPS_FROM = [0.15, 0.35] as const;
const CREASES_FROM = [0.35, 0.7] as const;
/** How narrow a crease is: higher is a sharper fold. */
const FOLD_SHARPNESS = 6;
/** Lumps push the skin out more than they lift it. */
const LUMP_LIFT = 0.6;

const smoothstep = (from: number, to: number, x: number) => {
  const share = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return share * share * (3 - 2 * share);
};

/**
 * How lumpy the slack skin is in `direction`: broad waves and finer ones.
 * The frequencies and phases are arbitrary, chosen only so no pattern repeats.
 */
const lumpiness = (direction: Vec3) =>
  Math.sin(3.1 * direction[0] + 1.3) * Math.sin(2.7 * direction[2] + 0.4) + 0.6 * Math.sin(3.7 * direction[1] + 2.1 * direction[0] + 0.8) + 0.45 * Math.sin(6.3 * direction[0] - 4.1 * direction[2] + 2.2) * Math.sin(5.7 * direction[1] + 3.3 * direction[2]);

/**
 * Where each point of a ball's skin ends up once the ball has gone flat: a
 * ball of `radius` centred on the origin, the floor under it at -`radius`
 * (y up), its top caving in around the direction `dent`. Points a little
 * inside or outside the skin, as in a seam's groove, keep their depth. Nothing
 * goes below the floor, and the flattened underside stays on it.
 */
export function deflate(radius: number, dent: Vec3 = DENT_TOWARD): (point: Vec3) => Vec3 {
  const dentLength = Math.hypot(...dent);
  const toward = dent.map((component) => component / dentLength);
  return ([x, y, z]) => {
    const distance = Math.hypot(x, y, z) || 1e-9;
    const direction: Vec3 = [x / distance, y / distance, z / distance];
    // How far up the round ball the point was, from 0 at its foot to 1 at its top.
    const up = (direction[1] + 1) / 2;
    const above = Math.max(0, (up - PATCH) / (1 - PATCH));
    const spread = 1 + BULGE * Math.sin(Math.PI * Math.min(1, up * BULGE_LOW)) ** BULGE_FLAT;

    let slumpedX = direction[0] * radius * spread;
    let slumpedZ = direction[2] * radius * spread;
    let slumpedY = -radius + 2 * radius * HEIGHT * above;

    // The cave-in: strongest at its centre, gone at its edge.
    const angle = Math.acos(Math.min(1, direction[0] * toward[0] + direction[1] * toward[1] + direction[2] * toward[2]));
    const caved = angle < DENT_REACH ? (1 - angle / DENT_REACH) ** 2 * (3 - 2 * (1 - angle / DENT_REACH)) : 0;
    slumpedY -= DENT * radius * caved;
    slumpedX *= 1 - DENT_DRAWS_IN * caved;
    slumpedZ *= 1 - DENT_DRAWS_IN * caved;

    // Lumps, broad and finer, and creases: narrow folds where the slack skin
    // buckled, deepest across the upper half. None on the flat underside.
    const skin = smoothstep(...LUMPS_FROM, up);
    const creases = creaseDepth(direction) * smoothstep(...CREASES_FROM, up);
    const lump = radius * skin * (LUMP * lumpiness(direction) - CREASE * creases);
    // The groove or bump the point had off the skin, carried with it.
    const off = distance - radius;
    slumpedX += direction[0] * (lump + off);
    slumpedZ += direction[2] * (lump + off);
    slumpedY += direction[1] * (LUMP_LIFT * lump + off);
    return [slumpedX, Math.max(slumpedY, -radius), slumpedZ];
  };
}

/** How deep the creases run in `direction`: three narrow folds across the skin, at arbitrary angles. */
function creaseDepth(direction: Vec3): number {
  const fold = (alongX: number, alongY: number, alongZ: number, phase: number) => (1 - Math.abs(Math.sin(alongX * direction[0] + alongY * direction[1] + alongZ * direction[2] + phase))) ** FOLD_SHARPNESS;
  return fold(4.2, 1.1, 2.3, 0.6) + fold(-2.4, 1.6, 4.6, 1.9) + 0.7 * fold(3.1, -2.2, -3.4, 0.2);
}
