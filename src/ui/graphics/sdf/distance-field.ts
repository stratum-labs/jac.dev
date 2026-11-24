/** How far each pixel of an image is from the outline of what is drawn on it, in pixels: negative inside, positive outside. Row by row from the top. */
export type DistanceField = { width: number; height: number; distance: Float32Array };

const FAR = 1e12;

/** Squared distances along one row or column to the nearest marked cell (Felzenszwalb and Huttenlocher). */
function squaredLine(f: Float64Array, n: number, out: Float64Array, v: Int32Array, z: Float64Array) {
  let k = 0;
  v[0] = 0;
  z[0] = -Infinity;
  z[1] = Infinity;
  for (let q = 1; q < n; q++) {
    let s = (f[q] + q * q - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
    while (s <= z[k]) {
      k--;
      s = (f[q] + q * q - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
    }
    k++;
    v[k] = q;
    z[k] = s;
    z[k + 1] = Infinity;
  }
  k = 0;
  for (let q = 0; q < n; q++) {
    while (z[k + 1] < q) k++;
    out[q] = (q - v[k]) * (q - v[k]) + f[v[k]];
  }
}

/** Distance from each pixel to the nearest pixel where `marked` holds. */
function distanceTo(marked: (i: number) => boolean, width: number, height: number): Float64Array {
  const grid = new Float64Array(width * height);
  for (let i = 0; i < grid.length; i++) grid[i] = marked(i) ? 0 : FAR;
  const n = Math.max(width, height);
  const [f, out, v, z] = [new Float64Array(n), new Float64Array(n), new Int32Array(n), new Float64Array(n + 1)];
  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) f[y] = grid[y * width + x];
    squaredLine(f, height, out, v, z);
    for (let y = 0; y < height; y++) grid[y * width + x] = out[y];
  }
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) f[x] = grid[y * width + x];
    squaredLine(f, width, out, v, z);
    for (let x = 0; x < width; x++) grid[y * width + x] = Math.sqrt(out[x]);
  }
  return grid;
}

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
