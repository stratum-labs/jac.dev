import type { Sdf } from "@/ui/graphics/sdf/Sdf";

/** A cone from its start, of radius `startRadius`, to its end, of radius `endRadius`, with both ends rounded: a tapered rod. */
export function roundCone(
  startX: number,
  startY: number,
  startZ: number,
  endX: number,
  endY: number,
  endZ: number,
  startRadius: number,
  endRadius: number,
): Sdf {
  const axisX = endX - startX;
  const axisY = endY - startY;
  const axisZ = endZ - startZ;
  const axisLengthSquared = axisX * axisX + axisY * axisY + axisZ * axisZ;
  const radiusDrop = startRadius - endRadius;
  const slantSquared = axisLengthSquared - radiusDrop * radiusDrop;
  const inverseAxisLengthSquared = 1 / axisLengthSquared;
  return (x, y, z) => {
    const fromStartX = x - startX;
    const fromStartY = y - startY;
    const fromStartZ = z - startZ;
    const along = fromStartX * axisX + fromStartY * axisY + fromStartZ * axisZ;
    const past = along - axisLengthSquared;
    const acrossX = fromStartX * axisLengthSquared - axisX * along;
    const acrossY = fromStartY * axisLengthSquared - axisY * along;
    const acrossZ = fromStartZ * axisLengthSquared - axisZ * along;
    const acrossSquared = acrossX * acrossX + acrossY * acrossY + acrossZ * acrossZ;
    const alongSquared = along * along * axisLengthSquared;
    const pastSquared = past * past * axisLengthSquared;
    const capThreshold = Math.sign(radiusDrop) * radiusDrop * radiusDrop * acrossSquared;
    if (Math.sign(past) * slantSquared * pastSquared > capThreshold) return Math.sqrt(acrossSquared + pastSquared) * inverseAxisLengthSquared - endRadius;
    if (Math.sign(along) * slantSquared * alongSquared < capThreshold) return Math.sqrt(acrossSquared + alongSquared) * inverseAxisLengthSquared - startRadius;
    return (Math.sqrt(acrossSquared * slantSquared * inverseAxisLengthSquared) + along * radiusDrop) * inverseAxisLengthSquared - startRadius;
  };
}
