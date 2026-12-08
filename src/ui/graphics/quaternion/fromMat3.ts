import type { Mat3 } from "@/ui/graphics/mat3/Mat3";
import type { Quat } from "@/ui/graphics/quaternion/Quat";

/** The turn a rotation matrix makes, with `w` never negative. */
export function fromMat3(matrix: Readonly<Mat3>): Quat {
  const turn = largestFirst(matrix);
  return turn[3] < 0 ? [-turn[0], -turn[1], -turn[2], -turn[3]] : turn;
}

/**
 * Shepperd's method: finds the largest of `w, x, y, z` from the diagonal, then
 * the other three from the off-diagonal sums and differences divided by it, so
 * no component comes from a square root near zero.
 */
function largestFirst([xx, xy, xz, yx, yy, yz, zx, zy, zz]: Readonly<Mat3>): Quat {
  const trace = xx + yy + zz;
  if (trace >= xx && trace >= yy && trace >= zz) {
    const fourW = 2 * Math.sqrt(1 + trace);
    return [(zy - yz) / fourW, (xz - zx) / fourW, (yx - xy) / fourW, fourW / 4];
  }
  if (xx >= yy && xx >= zz) {
    const fourX = 2 * Math.sqrt(1 + xx - yy - zz);
    return [fourX / 4, (xy + yx) / fourX, (xz + zx) / fourX, (zy - yz) / fourX];
  }
  if (yy >= zz) {
    const fourY = 2 * Math.sqrt(1 - xx + yy - zz);
    return [(xy + yx) / fourY, fourY / 4, (yz + zy) / fourY, (xz - zx) / fourY];
  }
  const fourZ = 2 * Math.sqrt(1 - xx - yy + zz);
  return [(xz + zx) / fourZ, (yz + zy) / fourZ, fourZ / 4, (yx - xy) / fourZ];
}
