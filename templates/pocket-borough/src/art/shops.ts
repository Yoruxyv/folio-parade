import { Pixels, dice, seedOf, mix } from "./pixel.ts";
import { pen, soot, plum, copper, clay, fire, corn, light, pine, teal, fern, leaf, mint, blue, iris, haze, cloud } from "./inks.ts";
import { LOT, EDGE, DEPTH, quay, lamp, shrub, pool, reflection } from "./harbor.ts";

const paints = {
  poppy: [0x622f54, 0xb54a56, 0xf9795d, 0xffbd75],
  bay: [0x21405c, 0x226b73, 0x3ca59a, 0x92e1b8],
  lilac: [0x3d3867, 0x6b4e9d, 0xa980d2, 0xf1b2ce],
  honey: [0x693751, 0xb6614d, 0xf59948, 0xffdb8d],
  denim: [0x223567, 0x39639d, 0x599fc3, 0xbde7e4],
} as const;

export type Paint = keyof typeof paints;
export const motifs = ["press", "glasshouse", "observatory", "radio", "clock", "studio"] as const;
export type Motif = (typeof motifs)[number];
export type Address = { id: string; shop?: Motif; paint?: Paint };

// All heights and offsets share a local 104-pixel frontage. The owner chooses
// only a motif and/or paint if they want a particular building.
const shapes: Record<Motif, { paint: Paint; w: number; top: number; chimney?: [number, number] }> = {
  press: { paint: "poppy", w: 72, top: 53, chimney: [77, 23] },
  glasshouse: { paint: "bay", w: 78, top: 62 },
  observatory: { paint: "lilac", w: 68, top: 54 },
  radio: { paint: "honey", w: 76, top: 56 },
  clock: { paint: "denim", w: 66, top: 57, chimney: [24, 27] },
  studio: { paint: "bay", w: 80, top: 61, chimney: [78, 37] },
};

export function describe(address: Address) {
  const seed = seedOf(address.id);
  const shop = address.shop ?? motifs[seed % motifs.length];
  const shape = shapes[shop];
  return { ...shape, seed, shop, colors: paints[address.paint ?? shape.paint] };
}

const emblems: Record<Motif, string[]> = {
  press: [
    "            ",
    "            ",
    " ####  #### ",
    " #+++##+++# ",
    " #++o##o++# ",
    " #+++##+++# ",
    " #++o##o++# ",
    " #+++##+++# ",
    " ####++#### ",
    "     ##     ",
  ],
  glasshouse: [
    "            ",
    "       #### ",
    "      #+++# ",
    " ### #++o#  ",
    " #++##o##   ",
    "  #o+##     ",
    "   ##+#     ",
    "     ##     ",
    "   ######   ",
    "    #++#    ",
    "    ####    ",
  ],
  observatory: [
    "            ",
    "     ##     ",
    "     ##     ",
    "    #++#    ",
    " ###++++### ",
    "  #++++++#  ",
    "   #++++#   ",
    "   #++++#   ",
    "   #+##+#   ",
    "  ###  ###  ",
  ],
  radio: [
    "            ",
    "  #      #  ",
    " #  #  #  # ",
    " # #    # # ",
    " # # ++ # # ",
    " #  #++#  # ",
    "  #  ##  #  ",
    "     ##     ",
    "    #++#    ",
    "   ######   ",
  ],
  clock: [
    "            ",
    "    ####    ",
    "   #++++#   ",
    "  #++#+++#  ",
    " #+++#++++# ",
    " #+++###++# ",
    " #++++++++# ",
    "  #++++++#  ",
    "   #++++#   ",
    "    ####    ",
  ],
  studio: [
    "      ##    ",
    "     #++#   ",
    "    #++++#  ",
    "   #++++#   ",
    "  #++++#    ",
    " #++++#     ",
    " #+++#   #  ",
    " #++#   #   ",
    " ###   #    ",
    "     #####  ",
  ],
};

export function crest(address: Address) {
  const { shop, colors } = describe(address);
  const p = new Pixels(16, 16);
  p.stamp(2, 2, emblems[shop], { "#": colors[3], "+": colors[2], o: colors[0] });
  return p.png();
}

type Style = ReturnType<typeof describe> & { on: boolean; frame: number };
const glow = (s: Style) => s.on ? [0xa34847, fire, corn, light] : [0x282447, 0x4f457b, 0x84639c, 0xffbe80];

function chimney(p: Pixels, x: number, y: number) {
  p.frame(x - 4, y, 9, 34, pen, copper);
  p.rect(x + 1, y, 3, 32, plum);
  for (let row = y + 4; row < y + 24; row += 3) {
    p.rect(x - 2, row, 3, 1, plum);
    p.dot(x - 3, row + 1, clay);
  }
  p.frame(x - 5, y, 11, 4, pen, clay);
  p.rect(x - 2, y + 1, 7, 1, copper);
}

function pane(p: Pixels, x: number, y: number, w: number, h: number, s: Style, warm = false) {
  const [shade, glass, pane, color] = glow(s);
  p.frame(x - 1, y - 1, w + 2, h + 2, s.colors[0], pen);
  p.rect(x + 1, y + 1, w - 2, h - 2, warm ? copper : glass);
  p.rect(x + 1, y + 3, w - 3, h - 5, warm ? fire : pane);
  p.rect(x + 2, y + h - 5, w - 5, 3, warm || s.on ? color : glass);
  p.rect(x + w - 3, y + 1, 2, h - 2, warm ? copper : shade);
  p.rect(x + 1, y + 4, w - 2, 1, pen);
  p.rect(x + Math.floor(w / 2), y + 1, 1, h - 2, pen);
  p.rect(x - 2, y + h, w + 4, 2, pen);
  p.rect(x - 1, y + h, w + 2, 1, s.colors[2]);
  p.dot(x + 2, y + 2, light);
}

function ivy(p: Pixels, start: number, y: number, w: number, seed: number) {
  const random = dice(seed);
  for (let x = start; x < start + w; x += 3) {
    const height = random(2, 12);
    p.rect(x, y, 1, height, pine);
    for (let i = 0; i < height; i += 3) {
      p.rect(x - 1, y + i, 2, 2, teal);
      p.rect(x + 1, y + i + 1, 2, 1, fern);
      p.dot(x - 1, y + i, leaf);
    }
  }
}

function dial(p: Pixels, x: number, y: number, r: number) {
  p.oval(x, y, r, r, pen);
  p.oval(x, y, r - 1, r - 1, copper);
  p.oval(x, y, r - 2, r - 2, light);
  for (let i = 0; i < 12; i++) {
    p.dot(x + Math.sin(i * Math.PI / 6) * (r - 3), y + Math.cos(i * Math.PI / 6) * (r - 3), copper);
  }
  p.path([[x - 3, y - 3], [x, y], [x + 5, y - 3]], plum);
  p.dot(x, y, pen);
}

function tiledRoof(p: Pixels, s: Style, floor: number, h: number, w: number, pitch: number) {
  const random = dice(s.seed);
  const [shade, dark, tile, rim] = s.colors;
  for (let row = 0; row < h; row++) {
    const depth = h - row;
    const x = Math.max(52 - w / 2, 52 - Math.round((row + 4) * pitch) - Math.max(0, w / 2 - Math.floor(h * pitch)));
    const y = floor - depth;
    p.rect(x - 1, y, 106 - 2 * x, 1, pen);
    p.rect(x, y, 104 - 2 * x, 1, row % 4 === 3 ? shade : dark);
    if (row % 4 === 1) {
      for (let tx = x + (row % 8 === 1 ? 1 : 4); tx < 99 - x; tx += 6) {
        p.rect(tx, y, 4, 1, random(0, 5) ? tile : dark);
        p.rect(tx + 4, y, 1, 2, shade);
        p.dot(tx, y + 1, tile);
      }
    }
    p.rect(x, y, 2, 1, rim);
    p.rect(102 - x, y, 2, 1, tile);
  }
  p.frame(50 - w / 2, floor, w + 4, 4, pen, dark);
  p.rect(51 - w / 2, floor + 1, w + 2, 1, tile);
}

function glasshouse(p: Pixels, s: Style) {
  // Plants under tall wedge-shaped roof glazing.
  const [dark, glass, rim, edge] = s.colors;
  for (let col = 0; col < 78; col++) {
    const h = Math.round(25 - Math.abs(39 - col) * .5);
    const x = col + 13;
    p.rect(x, 62 - h, 1, h + 10, dark);
    p.rect(x, 64 - h, 1, h + 6, glass);
    p.rect(x, 65 - h, 1, 2, rim);
    p.dot(x, 62 - h, edge);
    if (col % 10 === 2 || col % 10 === 3) p.rect(x, 65 - h, 1, Math.min(h - 2, 10), rim);
  }
  for (const x of [22, 31, 43, 62, 73, 84]) {
    const h = 10 + ((x * 13) % 12);
    p.rect(x, 68 - h, 1, h, pine);
    for (let i = 0; i < 4; i++) {
      const y = 69 - h + i * 3;
      const d = (i % 2 === 0 ? 1 : -1);
      p.line(x, y + 1, x + d * 4, y - 2, leaf);
      p.line(x, y + 2, x + d * 3, y, fern);
    }
  }
  for (let x = 13; x <= 91; x += 13) {
    const y = 37 + Math.round(Math.abs(52 - x) * .5);
    p.rect(x - 1, y + 2, 2, 70 - y, pine);
    p.rect(x - 1, y + 2, 1, 68 - y, rim);
    p.rect(x, y - 1, 1, 3, dark);
    p.dot(x, y - 2, edge);
  }
  p.rect(13, 62, 78, 2, pine);
  p.rect(13, 62, 78, 1, rim);
  p.path([[9, 58], [52, 36], [95, 58]], pen);
  p.path([[9, 57], [52, 35], [95, 57]], edge);
  p.rect(51, 27, 2, 10, pine);
  p.oval(51, 26, 2, 2, fire);
  p.dot(50, 25, light);
  ivy(p, 13, 65, 17, s.seed);
  ivy(p, 78, 64, 12, s.seed * 3);
}

function observatory(p: Pixels, s: Style) {
  const [shadow, shell, shine, cap] = s.colors;
  for (let i = -27; i <= 27; i++) {
    const h = 2 + Math.round(27 * Math.sqrt(1 - i * i / (27 * 27)));
    const x = 52 + i;
    p.rect(x, 54 - h, 1, h, pen);
    p.rect(x, 55 - h, 1, h - 1, i > 14 ? shadow : i < -4 ? shine : shell);
    if (i < -1 && h > 7) p.rect(x, 55 - h, 1, 2, cap);
    if (i < -15 && h > 11) p.rect(x, 60 - h, 1, 3, shell);
  }
  for (const width of [11, 21]) {
    for (let y = 0; y < 26; y++) {
      const x = Math.round(width * Math.sqrt(1 - y * y / (26 * 26)));
      p.dot(52 - x, 52 - y, shadow);
      p.dot(52 + x, 52 - y, shadow);
    }
  }
  p.frame(22, 50, 61, 5, pen, shell);
  p.rect(22, 50, 61, 1, cap);
  p.frame(43, 23, 20, 5, pen, cap);
  p.oval(60, 31, 7, 7, pen);
  p.oval(60, 31, 5, 5, plum);
  // Brass telescope and eye glass, both on the same axis.
  for (let i = 0; i <= 20; i++) {
    const x = 60 + i;
    const y = 31 - Math.floor(i * .65);
    const r = i <= 6 ? 3 : i < 15 ? 4 : 5;
    p.rect(x, y - r, 1, r * 2 + 1, pen);
    p.rect(x, y - r + 1, 1, r * 2 - 1, copper);
    p.rect(x, y - r + 1, 1, r, fire);
    p.dot(x, y - r + 2, light);
    if (i === 6 || i === 15) p.rect(x, y - r, 1, r * 2, plum);
  }
  p.oval(81, 18, 4, 6, pen);
  p.oval(81, 18, 3, 5, teal);
  p.oval(81, 17, 2, 3, mint);
  p.rect(80, 15, 2, 2, light);
  for (const x of [25, 35, 62, 72]) pane(p, x, 57, 8, 11, s);
}

function antenna(p: Pixels, x: number, y: number) {
  p.rect(x, y - 30, 1, 30, pen);
  p.line(x - 6, y, x, y - 24, pen);
  p.line(x + 6, y, x, y - 24, pen);
  p.path([[x + 5, y], [x - 4, y - 5], [x + 3, y - 11], [x - 2, y - 16]], soot);
  p.rect(x - 7, y - 22, 15, 1, pen);
  p.rect(x - 5, y - 25, 11, 1, pen);
  p.oval(x, y - 30, 1, 1, clay);
  p.dot(x, y - 30, light);
}

function upperFloor(p: Pixels, s: Style) {
  const [shade, dark, face, edge] = s.colors;
  const { top, w } = s;
  if (s.chimney) chimney(p, ...s.chimney);
  switch (s.shop) {
    case "press":
      tiledRoof(p, s, top, 34, 78, 1.12);
      p.frame(41, 35, 22, 22, pen, dark);
      for (let i = 0; i < 12; i++) p.rect(39 + i, 36 - i, 26 - 2 * i, 1, shade);
      p.path([[39, 36], [52, 23], [64, 36]], edge);
      p.path([[39, 37], [52, 24], [64, 37]], pen);
      pane(p, 45, 37, 14, 13, s, true);
      for (const x of [23, 37, 56, 70]) pane(p, x, 58, 10, 10, s);
      break;
    case "glasshouse":
      glasshouse(p, s);
      break;
    case "observatory":
      observatory(p, s);
      break;
    case "radio":
      antenna(p, 70, 46);
      p.frame(18, 42, 69, 19, pen, dark);
      p.frame(16, 41, 73, 5, pen, face);
      p.rect(17, 42, 71, 1, edge);
      for (let i = 0; i < 8; i++) p.rect(25 + i * 7, 48, 4, 7, shade);
      for (const x of [20, 33, 58, 71]) pane(p, x, 58, 12, 11, s, x === 33);
      p.frame(24, 30, 25, 12, pen, shade);
      for (let i = 0; i < 10; i++) {
        const h = [3, 5, 8, 5, 2, 4, 7, 6, 3, 1][i];
        p.rect(27 + i * 2, 40 - h, 1, h, i === 2 ? light : face);
      }
      p.rect(12, 54, 80, 2, pen);
      p.rect(13, 54, 78, 1, face);
      break;
    case "clock":
      tiledRoof(p, s, top, 22, 76, 1.2);
      p.frame(37, 27, 30, 42, pen, dark);
      tiledRoof(p, s, 30, 18, 32, .85);
      p.rect(51, 4, 2, 8, soot);
      p.rect(52, 5, 9, 3, clay);
      dial(p, 52, 48, 12);
      for (const x of [23, 71]) pane(p, x, 61, 11, 8, s);
      break;
    case "studio":
      tiledRoof(p, s, top, 21, w + 4, .5);
      for (const x of [27, 46, 65]) {
        pane(p, x, 45, 12, 12, s, x === 46);
        p.frame(x - 2, 42, 16, 3, pen, edge);
      }
      ivy(p, 14, 63, 12, s.seed);
      ivy(p, 79, 63, 10, s.seed + 7);
  }
}

// Canvas strips, folded scallops, and a metal flange.
function awning(p: Pixels, x: number, y: number, width: number, s: Style) {
  const [shade, dark, face, edge] = s.colors;
  const stripe = s.shop === "glasshouse" || s.shop === "press" || s.shop === "studio";
  const h = s.on ? 8 : 6;
  p.frame(x - 1, y - 1, width + 2, h + 2, pen, dark);
  for (let i = 0; i < width; i++) {
    const alternate = stripe && Math.floor(i / 5) % 2;
    const scallop = i % 5 !== 0;
    p.rect(x + i, y, 1, h, alternate ? edge : face);
    p.rect(x + i, y + h - 2, 1, 3, alternate ? 0xe1a176 : dark);
    p.rect(x + i, y + h + (scallop ? 1 : 0), 1, 1, pen);
    p.dot(x + i, y, alternate ? light : edge);
    if (!stripe && !scallop) p.rect(x + i, y + 2, 1, h - 2, shade);
  }
}

function workshop(p: Pixels, x: number, y: number, w: number, s: Style) {
  const [edge, glass, glowColor, highlight] = glow(s);
  p.frame(x, y, w, 24, pen, glass);
  p.rect(x + 2, y + 4, w - 4, 18, glowColor);
  p.rect(x + 3, y + 7, w - 6, 10, s.on ? light : mix(glass, glowColor, .7));
  for (let i = 0; i < 3; i++) {
    const dx = x + 6 + i * 10;
    p.rect(dx, y + 1, 1, 6, edge);
    p.rect(dx - 1, y + 5, 3, 1, edge);
    p.rect(dx - 1, y + 6, 3, 1, highlight);
  }
  const { frame, on } = s;
  const display = on ? pine : pen;
  const label = on ? light : haze;
  const center = x + Math.floor(w / 2);
  switch (s.shop) {
    case "glasshouse":
      for (const offset of [6, 17, 28, 37]) {
        const stem = x + offset;
        const h = Math.max(0, Math.min(5, frame + (offset === 17 ? 0 : -2)));
        p.frame(stem - 3, y + 15, 7, 5, plum, clay);
        p.rect(stem - 4, y + 15, 9, 1, copper);
        p.rect(stem, y + 14 - h, 1, 1 + h, fern);
        p.line(stem - 3, y + 12, stem, y + 14, teal);
        p.line(stem, y + 14, stem + 3, y + 11, fern);
        p.oval(stem, y + 14 - h, h > 1 ? 2 : 1, 1, on ? clay : plum);
        p.dot(stem, y + 14 - h, label);
      }
      break;
    case "radio":
      p.frame(x + 3, y + 9, w - 6, 12, pen, soot);
      for (const dx of [x + 8, x + w - 9]) {
        p.oval(dx, y + 15, 4, 4, plum);
        p.oval(dx, y + 15, 2, 2, iris);
        p.dot(dx, y + 15, label);
      }
      for (let i = -3; i <= 3; i++) {
        const h = on ? 2 + Math.round(Math.abs(6 * Math.sin(i * 4.5 + frame * 2))) : 1;
        p.rect(center + 2 * i, y + 19 - h, 1, h, on ? mint : teal);
        if (h > 5) p.dot(center + 2 * i, y + 18 - h, clay);
      }
      break;
    case "observatory": {
      p.frame(x + 3, y + 9, w - 6, 12, pen, display);
      for (const [dx, dy] of [[6, 11], [11, 17], [24, 12], [26, 17]]) p.dot(x + dx, y + dy, label);
      p.oval(center, y + 14, 4, 4, on ? clay : plum);
      p.rect(center - 2, y + 11, 4, 1, on ? corn : copper);
      p.line(center - 7, y + 17, center + 7, y + 12, on ? mint : teal);
      const angle = frame * .7;
      p.oval(center + 10 * Math.cos(angle), y + 14 + 4 * Math.sin(angle), 1, 1, label);
      break;
    }
    case "clock":
      p.frame(x + 3, y + 9, w - 6, 12, pen, plum);
      for (const dx of [7, 16, 25]) {
        p.oval(x + dx, y + 13, 3, 3, label);
        p.line(x + dx, y + 13, x + dx + 2 * Math.sin(frame + dx), y + 13 - 2 * Math.cos(frame + dx), pen);
        p.dot(x + dx, y + 18, corn);
      }
      break;
    case "press": {
      // A five-panel comic slides up from behind the book stand.
      const top = y + 18 - frame * 2;
      p.frame(x + 3, top, w - 6, 13, plum, label);
      for (let i = 0; i < 3; i++) {
        p.rect(x + 5 + 9 * i, top + 2, 8, 4, [clay, iris, blue][i]);
        p.rect(x + 5 + 9 * i, top + 5, 8, 1, plum);
        p.dot(x + 8 + 9 * i, top + 3, label);
      }
      p.rect(x + 5, top + 7, 12, 4, iris);
      p.rect(x + 18, top + 7, 14, 4, blue);
      p.rect(x + 23, top + 8, 3, 2, on ? corn : copper);
      break;
    }
    case "studio":
      for (let i = 0; i < 4; i++) {
        const h = Math.max(1, Math.min(8, 2 * frame - i));
        p.rect(x + 5 + i * 10, y + 11, 7, 9, label);
        p.rect(x + 6 + i * 10, y + 19 - h, 5, h, [clay, fern, iris, copper][i]);
      }
      break;
  }
  p.rect(x, y + 20, w, 4, pen);
  p.rect(x, y + 20, w, 1, s.colors[0]);
  p.rect(x - 1, y + 23, w + 2, 1, s.colors[2]);
  p.rect(x, y + 7, w, 1, plum);
  for (const dx of [Math.floor(w / 3), Math.floor(2 * w / 3)]) p.rect(x + dx, y, 1, 21, soot);
}

function door(p: Pixels, x: number, y: number, s: Style) {
  const [shade, dark, glass, warm] = glow(s);
  p.frame(x - 1, y - 2, 16, 28, pen, s.colors[1]);
  p.frame(x + 1, y, 12, 18, shade, glass);
  p.rect(x + 3, y + 2, 8, 11, s.on ? warm : dark);
  p.rect(x, y + 5, 13, 1, shade);
  p.rect(x + 6, y + 1, 1, 16, shade);
  p.frame(x + 2, y + 19, 10, 5, shade, s.colors[0]);
  p.rect(x + 11, y + 15, 2, 2, corn);
  p.frame(x - 3, y + 25, 20, 3, pen, plum);
  p.rect(x - 2, y + 25, 18, 1, s.on ? fire : copper);
  pool(p, x + 7, s.on);
}

function drawShop(address: Address, on: boolean, frame = 5) {
  const s: Style = { ...describe(address), on, frame };
  const p = new Pixels(LOT, EDGE + DEPTH);
  const { w, top, seed } = s;
  const [shade, dark, face, edge] = s.colors;
  const start = 52 - w / 2;
  const roll = dice(seed);
  quay(p, seed);
  for (let x = 0; x < LOT; x += 12) shrub(p, x, roll(89, 97), 11, seed + x);

  // Masonry, a recessed ground floor, then the illuminated case window.
  p.frame(start, top, w, 109 - top, pen, dark);
  for (let y = top + 2; y < 106; y += 3) {
    for (let x = start + 2 + (y % 2) * 4; x < start + w - 7; x += 8) {
      p.rect(x, y, 6, 1, roll(0, 1) ? shade : mix(dark, face, .45));
    }
  }
  p.rect(start + w - 6, top + 2, 5, 106 - top, shade);
  p.rect(start + 1, top + 2, 2, 106 - top, face);
  p.frame(start + 4, 74, w - 8, 35, pen, shade);
  p.rect(start + 5, 79, w - 10, 28, soot);
  upperFloor(p, s);

  const leftDoor = seed % 2 === 0;
  const doorX = leftDoor ? start + 9 : 104 - start - 23;
  const display = leftDoor ? start + 27 : start + 8;
  const displayW = w - 35;
  workshop(p, display, 80, displayW, s);
  door(p, doorX, 81, s);
  for (const x of [start + 2, 104 - start - 6]) {
    p.frame(x, 76, 4, 32, pen, dark);
    p.rect(x + 1, 79, 1, 23, face);
    p.frame(x - 1, 102, 6, 6, pen, shade);
  }
  awning(p, display - 2, 74, displayW + 4, s);
  p.frame(doorX - 3, 76, 20, 4, pen, dark);
  p.rect(doorX - 2, 77, 18, 1, edge);
  p.rect(doorX + 2, 79, 10, 1, on ? light : clay);

  // Enamel emblem with a second ring of light when open.
  if (s.shop === "radio" || s.shop === "studio") {
    p.frame(40, 61, 24, 22, pen, on ? light : face);
    p.frame(42, 63, 20, 18, dark, on ? shade : soot);
    for (const x of [41, 62]) for (const y of [62, 81]) p.dot(x, y, pen);
  } else {
  p.oval(52, 72, 11, 11, pen);
  p.oval(52, 72, 10, 10, on ? light : face);
  p.oval(52, 72, 9, 9, on ? fire : dark);
  p.oval(52, 72, 8, 8, on ? shade : soot);
  }
  p.stamp(46, 67, emblems[s.shop], { "#": on ? light : edge, "+": on ? corn : face, o: dark });

  const flowerX = leftDoor ? 104 - start : start;
  p.frame(flowerX - 4, 102, 9, 7, plum, copper);
  p.rect(flowerX - 5, 101, 11, 2, clay);
  shrub(p, flowerX, 98, 6, seed + 62, true);
  const signX = leftDoor ? start - 3 : 95 - start;
  if (s.shop === "glasshouse" || s.shop === "studio") {
    // Hanging baskets and a pair of low wooden planters.
    for (const dx of [signX, signX + 6]) {
      p.frame(dx - 1, 103, 8, 6, plum, copper);
      p.rect(dx, 104, 6, 1, clay);
      shrub(p, dx + 2, 100, 4, seed + dx, true);
    }
    ivy(p, start + 2, 75, 8, seed + 4);
  } else if (s.shop === "observatory" || s.shop === "clock") {
    // A glass lantern on an iron bracket.
    const post = signX + 4;
    p.rect(post, 70, 1, 13, pen);
    p.rect(leftDoor ? post : post - 5, 70, 6, 1, pen);
    p.frame(post - 3, 81, 7, 10, pen, on ? fire : copper);
    p.rect(post - 1, 82, 3, 8, on ? light : clay);
    p.rect(post - 1, 91, 3, 2, pen);
    p.rect(post - 4, 106, 9, 2, plum);
  } else if (s.shop === "radio") {
    // Portable radio in a packing crate.
    p.frame(signX - 1, 103, 12, 6, pen, copper);
    p.frame(signX, 97, 10, 7, pen, blue);
    p.rect(signX + 1, 98, 8, 1, on ? corn : cloud);
    p.line(signX + 8, 96, signX + 4, 92, plum);
    for (const x of [signX + 2, signX + 7]) p.oval(x, 101, 1, 1, soot);
  } else {
    p.rect(signX, 99, 2, 11, pen);
    p.rect(signX + 8, 99, 2, 11, pen);
    p.frame(signX, 97, 10, 11, pen, copper);
    p.rect(signX + 2, 99, 6, 7, pine);
    p.rect(signX + 3, 101, 4, 1, mint);
    p.rect(signX + 3, 103, 3, 1, mint);
  }
  if (seed % 3 === 0 && s.shop !== "press") lamp(p, 6, 111, 29);
  if (on) {
    p.rect(34, 115, 35, 1, fire);
    p.rect(46, 115, 11, 1, light);
  }
  if (frame === 5) reflection(p, seed, on, doorX + 7);
  return { p, display, displayW };
}

export function storefront(address: Address, on: boolean) {
  return drawShop(address, on).p.png();
}

// A six-frame strip of just the display window, including anything crossing
// its sill. The last frame matches the lit static drawing exactly.
export function activity(address: Address) {
  const { display, displayW } = drawShop(address, true, 0);
  const y = 88;
  const h = 12;
  const strip = new Pixels(displayW * 6, h);
  for (let frame = 0; frame < 6; frame++) {
    const { p } = drawShop(address, true, frame);
    for (let x = 0; x < displayW; x++)
      for (let dy = 0; dy < h; dy++)
        strip.dot(frame * displayW + x, dy, p.get(display + x, y + dy));
  }
  return { src: strip.png(), x: display, y, w: displayW, h };
}
