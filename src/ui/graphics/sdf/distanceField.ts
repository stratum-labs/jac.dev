/** How far each pixel of an image is from the outline of what is drawn on it, in pixels: negative inside, positive outside. Row by row from the top. */
export type DistanceField = { width: number; height: number; distance: Float32Array };

const FAR = 1e12;

/** The signed distance field of what is drawn on `canvas`: inside wherever it is more than half opaque. */
export function distanceField(canvas: HTMLCanvasElement): DistanceField {
  const { width, height } = canvas;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  const alpha = context ? context.getImageData(0, 0, width, height).data : new Uint8ClampedArray(width * height * 4);
  const inside = (i: number) => alpha[i * 4 + 3] > 127;
  const toInside = distanceTo(inside, width, height);
  const toOutside = distanceTo((i) => !inside(i), width, height);
  const distance = new Float32Array(width * height);
  for (let i = 0; i < distance.length; i++) distance[i] = inside(i) ? 0.5 - toOutside[i] : toInside[i] - 0.5;
  return { width, height, distance };
}

/** Distance from each pixel to the nearest pixel where `marked` holds. */
function distanceTo(marked: (i: number) => boolean, width: number, height: number): Float64Array {
  const grid = new Float64Array(width * height);
  for (let i = 0; i < grid.length; i++) grid[i] = marked(i) ? 0 : FAR;
  const longest = Math.max(width, height);
  const [costs, out, parabolas, boundaries] = [new Float64Array(longest), new Float64Array(longest), new Int32Array(longest), new Float64Array(longest + 1)];
  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) costs[y] = grid[y * width + x];
    squaredLine(costs, height, out, parabolas, boundaries);
    for (let y = 0; y < height; y++) grid[y * width + x] = out[y];
  }
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) costs[x] = grid[y * width + x];
    squaredLine(costs, width, out, parabolas, boundaries);
    for (let x = 0; x < width; x++) grid[y * width + x] = Math.sqrt(out[x]);
  }
  return grid;
}

/** Squared distances along one row or column to the nearest marked cell (Felzenszwalb and Huttenlocher). */
function squaredLine(costs: Float64Array, length: number, out: Float64Array, parabolas: Int32Array, boundaries: Float64Array) {
  let rightmost = 0;
  parabolas[0] = 0;
  boundaries[0] = -Infinity;
  boundaries[1] = Infinity;
  for (let position = 1; position < length; position++) {
    let crossing = (costs[position] + position * position - (costs[parabolas[rightmost]] + parabolas[rightmost] * parabolas[rightmost])) / (2 * position - 2 * parabolas[rightmost]);
    while (crossing <= boundaries[rightmost]) {
      rightmost--;
      crossing = (costs[position] + position * position - (costs[parabolas[rightmost]] + parabolas[rightmost] * parabolas[rightmost])) / (2 * position - 2 * parabolas[rightmost]);
    }
    rightmost++;
    parabolas[rightmost] = position;
    boundaries[rightmost] = crossing;
    boundaries[rightmost + 1] = Infinity;
  }
  rightmost = 0;
  for (let position = 0; position < length; position++) {
    while (boundaries[rightmost + 1] < position) rightmost++;
    out[position] = (position - parabolas[rightmost]) * (position - parabolas[rightmost]) + costs[parabolas[rightmost]];
  }
}
