// Optional source drawings for the fictional owners. Run from the project root.
// Running this script replaces only these three sample prints.
import { writeFileSync } from "node:fs";
let state = 47;
const random = () => (state = (state * 16807) % 2147483647) / 2147483647;
function print(id, ink) {
  writeFileSync(
    "public/assets/" + id + ".svg",
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 436" width="720" height="436">' +
      ink +
      "</svg>\n",
  );
}
let sky =
  '<defs><linearGradient id="night" x2="0" y2="1"><stop stop-color="#152645"/><stop offset=".61" stop-color="#215381"/><stop offset=".83" stop-color="#6d97a7"/><stop offset="1" stop-color="#ffba75"/></linearGradient><radialGradient id="glow"><stop stop-color="#ffeab3"/><stop offset="1" stop-color="#fff5b3" stop-opacity="0"/></radialGradient></defs><path fill="url(#night)" d="M0 0h720v436H0z"/>';
for (let i = 0; i < 6; i++)
  sky +=
    '<circle cx="360" cy="393" r="' +
    (84 + i * 90) +
    '" fill="none" stroke="#eacda3" stroke-width="1.15" opacity=".26"/>';
for (let i = 0; i < 13; i++) {
  let a = (i * Math.PI) / 12;
  sky +=
    '<path stroke="#fff5d7" opacity=".21" d="M360 393L' +
    (360 + 610 * Math.cos(a)).toFixed() +
    " " +
    (393 - 610 * Math.sin(a)).toFixed() +
    '"/>';
}
for (let i = 0; i < 400; i++)
  sky +=
    '<circle cx="' +
    (720 * random()).toFixed() +
    '" cy="' +
    (385 * random()).toFixed() +
    '" r="' +
    (0.25 + 1.55 * random()).toFixed(1) +
    '" fill="#fffbe0" opacity="' +
    (0.3 + random() * 0.7).toFixed(2) +
    '"/>';
// A point for each day in June except the missing 15th through 21st.
const step = 0.948 / 29;
for (let i = 0; i < 30; i++) {
  const r = 264;
  let a = (0.026 + i * step) * Math.PI;
  let x = +(360 - r * Math.cos(a)).toFixed(2),
    y = +(393 - r * Math.sin(a)).toFixed(2);
  if (i >= 14 && i <= 20) continue;
  sky += '<circle cx="' + x + '" cy="' + y + '" r="4" fill="#ffce78"/>';
  if (i !== 13 && i !== 29)
    sky +=
      '<path d="M' +
      x +
      " " +
      y +
      "A264 264 0 0 1 " +
      (360 - r * Math.cos(a + step * Math.PI)).toFixed() +
      " " +
      (393 - r * Math.sin(a + step * Math.PI)).toFixed() +
      '" stroke="#ffd48a" stroke-width="2" fill="none"/>';
}
sky +=
  '<path d="M428 125l24 -42h64" fill="none" stroke="#faffff" stroke-width="1.5"/><g font-family="sans-serif" fill="#fff4cf"><text x="39" y="54" font-weight="bold" font-size="23" letter-spacing="4">JUNE</text><text x="595" y="54" font-size="21">21:00</text><text x="523" y="91" font-size="20">15–21 Jun</text></g><g stroke="#fff0be" stroke-width="1.6" stroke-linejoin="round"><path fill="none" d="M286 255L318 211L357 256L396 226L441 276L401 301M323 210L383 178"/></g>';
for (const [x, y] of [
  [286, 255],
  [318, 211],
  [357, 256],
  [396, 226],
  [441, 276],
  [401, 301],
  [383, 178],
  [644, 176],
  [118, 105],
  [239, 62],
  [539, 243],
])
  sky +=
    '<g transform="translate(' +
    x +
    " " +
    y +
    ')"><circle r="15" fill="url(#glow)" opacity=".58"/><path d="M0-10 2-1 9 0 2 2 0 11 -2 2 -9 0 -2 -1Z" fill="#fff5d7"/></g>';
sky +=
  '<path d="M0 360Q40 342 90 355T210 351Q274 330 336 351T470 345T560 347Q661 322 720 336V436H0" fill="#244166" opacity=".66"/>';
for (let x = 0; x < 720;) {
  let h = 30 + Math.round(random() * 57),
    w = 16 + Math.round(random() * 50),
    y = 436 - h;
  sky += '<path fill="#192d45" d="M' + x + " " + y + "h" + w + "v" + h + "h-" + w + 'z"/>';
  for (let u = x + 5; u < x + w - 6; u += 10)
    for (let v = y + 5; v < 418; v += 12)
      if (random() < 0.45)
        sky +=
          '<rect x="' +
          u +
          '" y="' +
          v +
          '" width="5" height="7" fill="' +
          (random() > 0.5 ? "#ffc878" : "#82a7ac") +
          '"/>';
  x += w;
}
sky +=
  '<path fill="#0d2139" d="M0 393H98L115 376H164V351L208 321L250 351V394H320V375L371 345L417 374H476V340H536V374H556V354L595 332L647 363V393H720V436H0"/><path d="M480 343V303H515V342M497 342V232M467 263H527M480 253H515M487 241H506M497 280L516 294M497 280Q580 348 720 288M497 267Q245 399 0 234" stroke="#10233b" fill="none" stroke-width="3"/><g fill="#ffd692"><path d="M185 357H195V371H185ZM199 357H209V371H199ZM357 377H385V388H357ZM579 369H604V386H579Z"/></g>';
print("roof-map", sky);
let tape =
  '<path fill="#f9d5ae" d="M0 0h720v436H0Z"/><g font-family="monospace" font-size="30" font-weight="bold" fill="#642936"><text x="38" y="64">FIELD TAPE</text><text x="587" y="64">01:34</text></g><path d="M35 92H685M35 344H685" stroke="#642936" stroke-width="3"/>';
for (let i = 0; i < 163; i++) {
  let h =
    (0.24 + random() * 0.76) *
    (10 +
      90 * Math.pow(Math.max(0, Math.sin((i * Math.PI) / 54)), 4) +
      114 * Math.pow(Math.min(0, Math.sin((i * Math.PI) / 54)), 6));
  tape +=
    '<path d="M' +
    (36 + 4 * i) +
    " " +
    (218 - h).toFixed() +
    "v" +
    (2 * h).toFixed() +
    '" stroke="' +
    (i < 81 ? "#c4442d" : "#632a49") +
    '" stroke-width="3"/>';
}
for (const [i, x] of [152, 359, 587].entries())
  tape +=
    '<path d="M' +
    x +
    ' 99V341" stroke="#ab3b39" stroke-width="4"/><circle cx="' +
    x +
    '" cy="140" r="20" fill="#ffdb65" stroke="#734231" stroke-width="3"/><text x="' +
    x +
    '" y="148" font-weight="bold" font-size="25" text-anchor="middle" font-family="monospace" fill="#452d27">' +
    (i + 1) +
    "</text>";
print(
  "tape",
  tape +
    '<g font-family="monospace" font-size="22" fill="#69263a" text-anchor="middle"><text x="152" y="391">00:17</text><text x="359" y="391">00:47</text><text x="587" y="391">01:20</text></g>',
);
let herb =
  '<rect width="720" height="436" fill="#fff2d1"/><g stroke="#674c3a" fill="none"><rect x="22" y="22" width="676" height="392"/><path d="M82 342Q238 277 340 204T584 91" stroke-width="7"/></g>';
for (const [x, y, r, c] of [
  [147, 318, -133, "#607641"],
  [190, 294, 43, "#c39a44"],
  [251, 262, -100, "#4b6942"],
  [318, 219, 33, "#789345"],
  [384, 178, -92, "#a79655"],
  [433, 154, 32, "#67835a"],
  [497, 122, 12, "#627947"],
])
  herb +=
    '<g transform="translate(' +
    x +
    " " +
    y +
    ") rotate(" +
    r +
    ')"><path fill="' +
    c +
    '" d="M0 0Q-12-70 135-9Q55 68 0 0Z"/><path d="M0 0L129-8M18-1L39-20M39-3L70-24M61-4L89-16M18-1L48 20M39-3L64 17M61-4L91 9" stroke="#eee4ae" stroke-width="2" fill="none"/></g>';
print(
  "press",
  herb +
    '<path d="M85 318L132 379 161 357 113 299ZM531 72L562 142 607 115 578 55Z" fill="#dfb66e" opacity=".7"/><text x="412" y="379" font-family="serif" font-style="italic" font-size="28" fill="#635338">Garden press, No. 7</text>',
);
