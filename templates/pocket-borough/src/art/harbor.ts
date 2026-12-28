import { Pixels, dice, mix } from "./pixel.ts";
import { pen, soot, plum, copper, clay, fire, corn, light, pine, teal, fern, leaf, mint, blue, iris, haze, cloud, deep, river } from "./inks.ts";

export const LOT = 104;
export const EDGE = 138;
export const DEPTH = 44;

// A clump of leaves, darker at the base. Small variations use a fixed seed.
export function shrub(p: Pixels, x: number, y: number, r: number, seed: number, bloom = false) {
  const random = dice(seed);
  p.oval(x, y, r, r, pine);
  for (let i = 0; i < r * 4; i++) {
    const dx = random(-r, r);
    const dy = random(-r + 1, r - 1);
    if (dx * dx + dy * dy > r * r) continue;
    const shade = dy > r * .4 ? pine : dy > -r * .5 ? teal : fern;
    p.oval(x + dx, y + dy, Math.max(2, r >> 2), Math.max(1, r >> 2), shade);
    p.rect(x + dx, y + dy - 1, 2, 1, shade === fern ? leaf : fern);
    if (bloom && random(0, 4) === 0) {
      p.rect(x + dx, y + dy, 2, 2, random(0, 1) ? clay : cloud);
      p.dot(x + dx, y + dy, light);
    }
  }
}

export function tree(p: Pixels, x: number, y: number, h: number, seed: number) {
  p.rect(x - 2, y - h, 5, h, pen);
  p.rect(x - 1, y - h, 2, h, plum);
  p.path([[x + 1, y - 9], [x + 8, y - 17], [x + 9, y - 28]], pen);
  p.line(x - 1, y - 11, x - 10, y - 20, pen);
  const random = dice(seed);
  for (let i = 0; i < 11; i++) {
    shrub(p, x + random(-10, 10), y - h + random(-8, 10), random(6, 12), seed + i * 36);
  }
}

export function lamp(p: Pixels, x: number, ground: number, height = 35) {
  const y = ground - height;
  p.rect(x - 1, y, 3, height, pen);
  p.rect(x - 2, ground - 7, 5, 7, pen);
  p.rect(x - 3, ground - 2, 7, 2, soot);
  p.rect(x - 1, y, 1, height - 8, plum);
  p.rect(x - 3, y, 7, 2, pen);
  p.frame(x - 3, y - 8, 7, 8, pen, fire);
  p.rect(x - 1, y - 7, 3, 6, light);
  p.rect(x - 4, y - 9, 9, 2, pen);
  p.rect(x - 2, y - 11, 5, 2, pen);
  p.rect(x, y - 13, 1, 2, copper);
  p.rect(x - 2, y + 2, 5, 1, copper);
  p.rect(x - 2, ground - 5, 4, 1, copper);
  p.rect(x - 2, y - 10, 4, 1, iris);
}

// The front edge is deliberately uninterrupted so buildings can swap neighbors.
export function quay(p: Pixels, seed: number) {
  const roll = dice(seed * 7);
  p.rect(0, 90, p.w, 21, pine);
  p.rect(0, 107, p.w, 9, iris);
  p.rect(0, 107, p.w, 2, soot);
  for (let y = 110; y < 115; y += 2)
    for (let x = roll(-8, 1); x < p.w; x += 17) {
      p.rect(x, y, 15, 1, roll(0, 1) ? 0x6b5681 : 0x5e4e76);
      p.dot(x, y, blue);
    }
  p.rect(0, 115, p.w, 23, pen);
  for (let y = 117; y < 137; y += 4) {
    for (let x = roll(-9, 0); x < p.w; x += 12) {
      p.rect(x, y, 11, 3, roll(0, 3) ? 0x332f55 : 0x3c365e);
      p.rect(x, y, 9, 1, roll(0, 2) ? 0x494068 : 0x463660);
      if (roll(0, 2) === 0) p.dot(x + 3, y + 2, soot);
    }
  }
  for (let x = 0; x < p.w; x += 13) {
    p.rect(x, 115, 12, 1, haze);
    p.rect(x + 1, 116, 11, 1, iris);
  }
  for (let i = 0; i < 14; i++) {
    const x = roll(0, p.w);
    p.rect(x, 136 - roll(0, 2), roll(2, 6), 3, pine);
  }
  p.rect(0, 136, p.w, 2, deep);
}

// A lamp's light reaches both the street and the water.
export function pool(p: Pixels, x: number, on: boolean) {
  p.oval(x, 111, on ? 24 : 9, 2, on ? 0xab5a67 : 0x7f5672);
  p.oval(x, 111, on ? 17 : 6, 1, on ? 0xe98c60 : 0xa96d70);
  if (on) {
    p.rect(x - 5, 111, 8, 1, corn);
    p.rect(x + 8, 112, 5, 1, fire);
  }
}

export function chain(p: Pixels, x: number, y: number, end: number) {
  for (let i = x; i < end; i += 2)
    p.dot(i, y + Math.round(4 * Math.sin(Math.PI * (i - x) / (end - x))), pen);
  for (const dx of [x, end]) {
    p.rect(dx - 2, y - 2, 5, 9, pen);
    p.rect(dx - 2, y - 2, 5, 1, copper);
    p.rect(dx - 1, y, 1, 6, plum);
    p.dot(dx, y - 2, corn);
  }
}

// Sample just this parcel's image in reverse. Thin broken horizontal strokes
// widen and lose contrast as they travel towards the viewer.
export function reflection(p: Pixels, seed: number, lit = false, focus = 52) {
  const roll = dice(seed + 7739);
  for (let y = 0; y < DEPTH; y++) {
    const row = EDGE + y;
    const displacement = roll(-2, 2) + Math.round(2 * Math.sin(y));
    const rippledY = EDGE - 1 - y * 2 + roll(-2, 0);
    const water = mix(river, deep, Math.max(0, (y - 10) / (DEPTH - 11)));
    for (let x = 0; x < p.w; x++) {
      const dx = Math.min(p.w - 1, Math.max(0, x + displacement + roll(-1, 1)));
      const source = p.get(dx, rippledY);
      const tint = mix(source, water, .48 + y / 90);
      p.dot(x, row, mix(tint, deep, Math.max(0, y - 32) / 11));
    }
    for (let i = 0; i < p.w / 12; i++) {
      const x = roll(1, p.w - 2);
      const warm = lit && Math.abs(x - focus) < 8 + y / 3;
      const shade = warm ? (roll(0, 1) ? fire : light) : (roll(0, 1) ? 0x3894af : 0x456fb4);
      const brightness = Math.max(0, 1 - Math.abs(y - 14) / 28);
      p.rect(x, row, roll(2, 9), 1, mix(p.get(x, row), shade, brightness * (warm ? .85 : .48)));
    }
  }
}

export function garden(left: boolean) {
  const p = new Pixels(136, EDGE + DEPTH);
  const seed = left ? 117 : 620;
  quay(p, seed);
  for (const x of [25, 54, 88, 110])
    tree(p, x, 107, x === 88 ? 55 : x === 54 ? 30 : 38, seed * x);
  for (let x = 0; x < p.w; x += 9) shrub(p, x, 101, 9, seed + x);
  for (let x = 8; x < p.w; x += 16) chain(p, x - 5, 109, x + 11);
  lamp(p, left ? 118 : 18, 108);
  // Park benches face the river.
  const bench = left ? 69 : 43;
  p.rect(bench, 97, 25, 2, copper);
  p.rect(bench, 100, 25, 2, copper);
  p.rect(bench - 1, 104, 27, 2, clay);
  for (const x of [bench + 2, bench + 21]) p.rect(x, 96, 2, 14, pen);
  if (left) {
    // Pedestrian bridge. The deck and parapet follow a shallow arch.
    for (let i = -41; i <= 41; i++) {
      const x = 62 + i;
      const rise = Math.round(8 * Math.cos(i / 41 * Math.PI / 2));
      const spring = 112 - rise;
      p.rect(x, spring, 1, EDGE - spring, plum);
      p.rect(x, spring + 3, 1, 20, 0x3f3c68);
      p.dot(x, spring - 1, haze);
      p.dot(x, spring + 1, iris);
      p.dot(x, spring + 2, pen);
      if (i % 6 === 0) p.rect(x, spring - 8, 1, 8, pen);
      p.rect(x, spring - 9, 1, 2, soot);
      p.dot(x, spring - 10, copper);
      if (Math.abs(i) < 35) {
        const h = Math.round(Math.sqrt(1 - i * i / (35 * 35)) * 22);
        p.rect(x, EDGE - h - 5, 1, 5, i % 5 === 0 ? plum : iris);
        p.dot(x, EDGE - h - 5, haze);
        p.rect(x, EDGE - h, 1, h, pen);
        p.rect(x, EDGE - h + 5, 1, h - 5, blue);
        p.rect(x, EDGE - 4, 1, 4, river);
      }
    }
    for (const x of [21, 102]) {
      p.frame(x - 3, 100, 7, 15, pen, plum);
      p.frame(x - 4, 99, 9, 4, pen, iris);
    }
  } else {
    // A flight of stone steps to a timber landing.
    const start = 17;
    for (let i = 0; i < 6; i++) {
      p.rect(start + i * 4, 115 + i * 3, 18, 22 - i * 3, soot);
      p.rect(start + i * 4, 115 + i * 3, 18, 1, haze);
      p.rect(start + i * 4, 116 + i * 3, 18, 1, iris);
    }
    p.frame(start + 13, 133, 29, 5, pen, copper);
    p.rect(start + 13, 133, 29, 1, clay);
    // Two posts and a life ring along the quay.
    for (const x of [74, 106]) {
      p.rect(x - 2, 111, 5, 28, pen);
      p.rect(x - 1, 111, 2, 25, copper);
      p.rect(x - 2, 111, 5, 1, clay);
    }
    p.oval(90, 122, 7, 7, pen);
    p.oval(90, 122, 6, 6, clay);
    p.rect(89, 116, 3, 13, light);
    p.rect(84, 121, 13, 3, light);
    p.oval(90, 122, 3, 3, pen);
  }
  reflection(p, seed, true, left ? 118 : 18);
  return p.png();
}

export function harborWall() {
  const p = new Pixels(211, EDGE + DEPTH);
  quay(p, 83);
  for (let x = 0; x < p.w; x += 12) shrub(p, x, 96, 14, x * 73 + 2);
  for (let x = 8; x < p.w; x += 16) chain(p, x - 5, 109, x + 11);
  reflection(p, 83);
  return p.png();
}

export function skiff() {
  const p = new Pixels(56, 21);
  p.rect(10, 17, 39, 2, blue);
  p.rect(5, 20, 13, 1, iris);
  p.rect(29, 19, 15, 1, 0x348598);
  p.frame(12, 5, 20, 7, pen, copper);
  p.frame(15, 6, 6, 5, plum, fire);
  p.frame(24, 6, 6, 5, plum, corn);
  p.rect(11, 4, 23, 2, pen);
  p.rect(11, 3, 22, 1, mint);
  p.frame(36, 2, 4, 9, pen, clay);
  p.rect(35, 1, 6, 2, pen);
  p.rect(7, 9, 1, 4, pen);
  p.rect(6, 7, 3, 2, corn);
  for (let i = 0; i < 6; i++) {
    p.rect(2 + i, 11 + i, 50 - i * 2, 1, [pen, mint, teal, pine, pine, pen][i]);
  }
  p.rect(42, 14, 5, 1, fern);
  return p.png();
}

export function smoke() {
  const p = new Pixels(15, 12);
  p.oval(6, 7, 5, 3, iris);
  p.oval(4, 6, 3, 2, haze);
  p.oval(8, 4, 4, 3, haze);
  p.oval(12, 6, 2, 1, haze);
  p.rect(3, 5, 3, 1, cloud);
  return p.png();
}
