// Build-only, integer-grid paintbox. Each sprite is embedded as a lossless PNG.
// Ink values are ordinary 0xRRGGBB. Unpainted cells keep their transparency.
import { crc32, deflateSync } from "node:zlib";

export type Ink = number;
export type Point = readonly [number, number];

export const mix = (base: Ink, layer: Ink, fraction: number) => {
  const channel = (shift: number) => Math.round(
    ((base >> shift) & 255) * (1 - fraction) + ((layer >> shift) & 255) * fraction
  );
  return (channel(16) << 16) | (channel(8) << 8) | channel(0);
};

export function seedOf(id: string) {
  let value = 467;
  for (const char of id) value = (Math.imul(value, 31) + char.charCodeAt(0)) >>> 0;
  return value;
}

export function dice(seed: number) {
  let value = seed;
  return (minimum: number, maximum: number) => {
    value = (Math.imul(1664525, value) + 1013904223) >>> 0;
    return minimum + Math.floor(value / 4294967296 * (1 + maximum - minimum));
  };
}

function block(name: string, data = Buffer.alloc(0)) {
  const chunk = Buffer.alloc(data.length + 12);
  chunk.writeUInt32BE(data.length);
  chunk.write(name, 4);
  data.copy(chunk, 8);
  chunk.writeUInt32BE(crc32(chunk.subarray(4, chunk.length - 4)), chunk.length - 4);
  return chunk;
}

export class Pixels {
  w: number;
  h: number;
  bytes: Buffer;
  constructor(w: number, h: number) {
    this.w = w;
    this.h = h;
    this.bytes = Buffer.alloc((w * 4 + 1) * h);
  }
  index(x: number, y: number) {
    return Math.round(y) * (4 * this.w + 1) + 1 + Math.round(x) * 4;
  }
  contains(x: number, y: number) {
    return x >= 0 && x < this.w && y >= 0 && y < this.h;
  }
  get(x: number, y: number, fallback = 0x181630): Ink {
    if (!this.contains(x, y)) return fallback;
    const rgba = this.bytes.readUInt32BE(this.index(x, y));
    return rgba ? rgba >>> 8 : fallback;
  }
  dot(x: number, y: number, color: Ink) {
    if (this.contains(Math.round(x), Math.round(y)))
      this.bytes.writeUInt32BE(color * 256 + 255, this.index(x, y));
  }
  rect(x: number, y: number, w: number, h: number, color: Ink) {
    for (let row = 0; row < h; ++row)
      for (let col = 0; col < w; ++col) this.dot(x + col, y + row, color);
  }
  frame(x: number, y: number, w: number, h: number, edge: Ink, face: Ink) {
    this.rect(x, y, w, h, edge);
    this.rect(x + 1, y + 1, w - 2, h - 2, face);
  }
  line(x: number, y: number, toX: number, toY: number, color: Ink) {
    const length = Math.max(1, Math.abs(toX - x), Math.abs(toY - y));
    for (let i = 0; i <= length; ++i) {
      this.dot(x + (toX - x) * i / length, y + (toY - y) * i / length, color);
    }
  }
  path(points: Point[], color: Ink) {
    for (let i = 1; i < points.length; i++) {
      this.line(points[i - 1][0], points[i - 1][1], points[i][0], points[i][1], color);
    }
  }
  oval(x: number, y: number, rx: number, ry: number, color: Ink) {
    for (let j = -ry; j <= ry; ++j) {
      const span = Math.round(Math.sqrt(1 - Math.pow(j / ry, 2)) * rx);
      this.rect(x - span, y + j, 2 * span + 1, 1, color);
    }
  }
  stamp(x: number, y: number, rows: string[], inks: Record<string, Ink>) {
    rows.forEach((row, dy) => [...row].forEach((cell, dx) => {
      if (cell in inks) this.dot(x + dx, y + dy, inks[cell]);
    }));
  }
  png() {
    const header = Buffer.alloc(13);
    header.writeUInt32BE(this.w);
    header.writeUInt32BE(this.h, 4);
    header[8] = 8;
    header[9] = 6; // 8-bit truecolor with alpha
    return "data:image/png;base64," + Buffer.concat([
      Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
      block("IHDR", header),
      block("IDAT", deflateSync(this.bytes, { level: 9 })),
      block("IEND"),
    ]).toString("base64");
  }
}
