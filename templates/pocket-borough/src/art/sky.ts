import { Pixels, dice, mix } from "./pixel.ts";
import { light, corn, cloud, blue, mint } from "./inks.ts";

const width = 784;

// The last 58 rows of skyline are tucked behind the shops.
export function skyline() {
  const art = new Pixels(width, 196);
  const roll = dice(163);
  const bands = [
    [0, 0x171739], [35, 0x252353], [69, 0x403776], [93, 0x735298],
    [117, 0xb96b9f], [134, 0xffa789], [161, 0xf6b68a],
  ];
  for (let i = 1; i < bands.length; i++) {
    const [start, dusk] = bands[i - 1];
    const [end, rose] = bands[i];
    for (let y = start; y < end; y++) {
      art.rect(0, y, width, 1, mix(dusk, rose, Math.floor((y - start) / 3) * 3 / (end - start)));
    }
  }
  for (let i = 0; i < 505; i++) {
    const x = roll(0, width);
    const y = roll(1, 119);
    const c = roll(0, 2) ? 0xffdaba : mint;
    art.dot(x, y, mix(art.get(x, y), c, roll(2, 7) / 10));
    if (roll(0, 22) === 0) {
      art.line(x, y - 2, x, y + 2, mix(art.get(x, y), c, .4));
      art.line(x - 1, y, x + 1, y, c);
      art.dot(x, y, light);
    }
  }
  // Rose-bottomed, broken banks of clouds.
  for (let i = 0; i < 32; i++) {
    const x = roll(0, width);
    const y = roll(83, 134);
    const w = roll(12, 61);
    const tint = roll(12, 24) / 100;
    const face = mix(art.get(x, y), 0x713b80, .44);
    const base = mix(art.get(x, y), cloud, tint);
    let h = 1;
    for (let dx = 0; dx < w; dx++) {
      h = Math.min(w - dx, 6, Math.max(1, h + roll(-1, 1)));
      art.rect(x + dx, y - h, 1, h, face);
      if (roll(0, 3)) art.dot(x + dx, y, base);
    }
    art.rect(x - 6, y - 1, w / 3, 1, base);
    art.rect(x + w - 6, y - 3, 12, 1, base);
  }

  // Two ridges, hazy industrial buildings, then a dark roofscape.
  for (let j = 0; j < 2; j++) {
    const color = j ? 0x965886 : 0xbf7192;
    for (let x = 0; x < width; x++) {
      const y = Math.round(127 + j * 8 + 6 * Math.sin(x * .078 + j) + 9 * Math.sin(x * .033) + Math.cos(x * .4));
      art.rect(x, y, 1, 196 - y, color);
    }
  }
  for (let j = 0; j < 3; j++) {
    const wall = [0x784f87, 0x4a427b, blue][j];
    const shade = [0x684b82, 0x423771, 0x22264f][j];
    const panes = [0xe9909b, 0xfb9e8d, corn];
    for (let x = -4; x < width;) {
      const w = roll(6, 21) + j * 2;
      const y = roll(114, 146) + j * 14;
      const profile = roll(0, 7);
      if (profile < 3) {
        art.rect(x + 2, y - 3, w / 2, 3, shade);
        art.rect(x + 2, y - 7, 1, 7, shade);
        art.dot(x + 2, y - 8, panes[j]);
      } else if (profile === 3) {
        art.rect(x + 3, y - 8, 3, 10, wall);
        art.rect(x + 2, y - 9, 5, 1, shade);
      } else if (profile === 4) {
        for (let i = 0; i < w; i++) {
          const h = Math.floor(Math.min(i, w - i) * .68);
          art.rect(x + i, y - h, 1, h, shade);
        }
      }
      art.rect(x, y, w, 196 - y, wall);
      art.rect(x + w - 3, y, 3, 196 - y, shade);
      art.rect(x, y, w, 1, shade);
      for (let wx = x + 1; wx < x + w - 3; wx += 3)
        for (let wy = y + 3; wy < 193; wy += 4)
          art.rect(wx, wy, Math.min(j + 1, 2), 2, !roll(0, 6) ? panes[j] : mix(wall, shade, .87));
      x += w + roll(-1, 4);
    }
  }
  return art.png();
}

export function moon() {
  const art = new Pixels(40, 40);
  for (let x = 0; x < 40; x++) {
    for (let y = 0; y < 40; y++) {
      const distance = Math.hypot(x - 20, y - 20);
      if (distance < 14 && Math.hypot(x - 25, y - 15) > 12.7) {
        art.dot(x, y, distance > 13 ? 0xffc295 : 0xffefb0);
      }
    }
  }
  for (const [x, y] of [[5, 8], [23, 16], [32, 5]]) {
    art.rect(x, y - 2, 1, 5, corn);
    art.rect(x - 1, y, 3, 1, light);
    art.dot(x - 3, y + 4, 0xffd395);
  }
  return art.png();
}

export function glint() {
  const art = new Pixels(7, 7);
  art.rect(3, 0, 1, 7, 0xe9c4ff);
  art.rect(0, 3, 7, 1, 0xe9c4ff);
  art.oval(3, 3, 1, 1, light);
  return art.png();
}
