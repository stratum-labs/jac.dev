import { writeFileSync } from "node:fs";
import { deflateSync } from "node:zlib";

import { jackMarkSolid } from "@/site/Logo/mark/jackMarkSolid";
import { silhouette } from "@/ui/graphics/sdf/silhouette";

const [out, sizeArg = "1024", hex = "#151411"] = process.argv.slice(2);
if (!out) throw new Error("usage: bun scripts/exportMark.ts <out.png> <size px> <#rrggbb>");
const size = Number(sizeArg);
const ink = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const field = silhouette(jackMarkSolid.sdf, 1.06, size);

/** Rows of RGBA, each led by a filter byte; the edge softened by a pixel. */
const stride = size * 4 + 1;
const pixels = Buffer.alloc(size * stride);
for (let y = 0; y < size; y++)
  for (let x = 0; x < size; x++) {
    const offset = y * stride + 1 + x * 4;
    pixels.set([...ink, Math.round(255 * Math.min(1, Math.max(0, 0.5 - field.distance[y * size + x])))], offset);
  }

const table = Array.from({ length: 256 }, (_, byte) => {
  let value = byte;
  for (let bit = 0; bit < 8; bit++) value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
  return value >>> 0;
});
const crc = (bytes: Buffer) => {
  let checksum = 0xffffffff;
  for (const byte of bytes) checksum = table[(checksum ^ byte) & 0xff] ^ (checksum >>> 8);
  return (checksum ^ 0xffffffff) >>> 0;
};
const chunk = (type: string, data: Buffer) => {
  const body = Buffer.concat([Buffer.from(type), data]);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const check = Buffer.alloc(4);
  check.writeUInt32BE(crc(body));
  return Buffer.concat([length, body, check]);
};
const header = Buffer.alloc(13);
header.writeUInt32BE(size, 0);
header.writeUInt32BE(size, 4);
header[8] = 8; // bits per channel
header[9] = 6; // RGBA
writeFileSync(out, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", header), chunk("IDAT", deflateSync(pixels)), chunk("IEND", Buffer.alloc(0))]));
