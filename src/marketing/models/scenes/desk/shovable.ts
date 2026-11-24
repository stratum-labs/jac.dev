import type {
  Move,
  Placed,
} from "@/marketing/models/scenes/scene-clock";
import { axisAngle } from "@/ui/graphics/quaternion/axis-angle";
import { multiply } from "@/ui/graphics/quaternion/multiply";

/** What pushes stickers aside on the desk, at a moment: its middle (x, z), how far it is turned, and how far it reaches each way along its width and depth. */
export type Footprint = {
  x: number;
  z: number;
  yaw: number;
  half: readonly [x: number, z: number];
};

/** A turn for each unit a shoved sticker is pushed. */
const SPIN = 3;

/** How a shoved sticker reacts besides moving: a hop and a rock that die away. */
export type Knock = { hop: number; rock: number };

/** Knocked by something hard pushed into it: it jumps a little. */
const KNOCKED: Knock = { hop: 0.018, rock: 0.3 };

/** How long a knock takes to die away, in seconds. */
const SETTLES = 1;

/**
 * `placed`, `since` seconds after a knock that pushed it along `push` (a unit
 * direction across the desk): hopping up and rocking about the line across
 * the push, both dying away within a second.
 */
function knocked(
  placed: Placed,
  since: number,
  push: readonly [number, number],
  { hop, rock }: Knock = KNOCKED,
): Placed {
  if (since < 0 || since > SETTLES) return placed;
  const [x, y, z] = placed.position;
  return {
    ...placed,
    position: [x, y + hop * Math.exp(-since / 0.1), z],
    quaternion: multiply(
      axisAngle(
        [-push[1], 0, push[0]],
        rock * Math.exp(-since / 0.18) * Math.sin(since * 28),
      ),
      placed.quaternion,
    ),
  };
}

/**
 * A sticker lying on the desk that anything moved into it shoves aside: pushed
 * out past the pusher's edge the shortest way, turned a little by the knock,
 * hopping and rocking a moment, and left lying where it was pushed.
 * `rest` is where it lies now, for anything that sends it back there.
 *
 * @param spot Where it lies to begin with.
 * @param footprint Where the pusher is at a moment, and how far it reaches.
 * @param radius How far the sticker reaches from its middle, each way.
 * @param knock How it hops and rocks when shoved.
 */
export function shovable(
  spot: Placed,
  footprint: (time: number) => Footprint,
  radius: number,
  knock: Knock = KNOCKED,
): { move: Move; rest: () => Placed } {
  let [x, z] = [spot.position[0], spot.position[2]];
  let turn = 0;
  let shovedAt = -10;
  let push: readonly [number, number] = [1, 0];
  const placed = (): Placed => ({
    position: [x, spot.position[1], z],
    quaternion: multiply(axisAngle([0, 1, 0], turn), spot.quaternion),
    scale: spot.scale,
  });
  const move: Move = (time) => {
    const { x: cx, z: cz, yaw, half } = footprint(time);
    // Into the pusher's own frame, where its footprint is a plain box.
    const [c, s] = [Math.cos(yaw), Math.sin(yaw)];
    const [wx, wz] = [x - cx, z - cz];
    let [lx, lz] = [c * wx - s * wz, s * wx + c * wz];
    const [hx, hz] = [half[0] + radius, half[1] + radius];
    if (Math.abs(lx) < hx && Math.abs(lz) < hz) {
      if (hx - Math.abs(lx) < hz - Math.abs(lz)) lx = Math.sign(lx || 1) * hx;
      else lz = Math.sign(lz || 1) * hz;
      const [nx, nz] = [cx + c * lx + s * lz, cz - s * lx + c * lz];
      const moved = Math.hypot(nx - x, nz - z);
      push = [(nx - x) / (moved || 1), (nz - z) / (moved || 1)];
      turn += moved * SPIN * (push[0] * push[1] >= 0 ? 1 : -1);
      [x, z] = [nx, nz];
      shovedAt = time;
    }
    return knocked(placed(), time - shovedAt, push, knock);
  };
  return { move, rest: () => placed() };
}
