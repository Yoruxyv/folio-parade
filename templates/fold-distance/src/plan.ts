import type { Entry } from "./data/portfolio.ts";
export function comparable(entries: Entry[]) {
  const dates = entries
    .filter((e) => Number.isFinite(e.year))
    .sort((a, b) => a.year! - b.year!);
  const groups = [...new Set(dates.map((e) => e.topic))]
    .filter((topic) => topic?.trim())
    .map((k) => dates.filter((e) => e.topic === k));
  return groups
    .sort((a, b) => b.length - a.length)
    .filter((g) => g.length >= 2);
}
// Sample the backdrop evenly. The complete record stays in the normal reading order.
export function panels(count: number, a: number, b: number) {
  const essential = Array.from(new Set([a, b, 0, count - 1]));
  while (essential.length < Math.min(6, count)) {
    let best = -1,
      choice = -1;
    for (let i = 0; i < count; i++) {
      const gap = Math.min(...essential.map((x) => Math.abs(i - x)));
      if (gap > best) {
        best = gap;
        choice = i;
      }
    }
    essential.push(choice);
  }
  return essential.sort((x, y) => x - y);
}
export function chain(
  count: number,
  left: number,
  right: number,
  progress: number,
) {
  const pieces: {
    index: number;
    start: number;
    length: number;
    theta: number;
    x: number;
    z: number;
  }[] = [];
  let x = 0,
    z = 0,
    sign = (left + 1) % 2 === 0 ? 1 : -1;
  for (let i = 0; i < count; i++) {
    const inner = i > left && i < right;
    const parts = inner && (right - left) % 2 === 0 && i === left + 1 ? 2 : 1;
    for (let j = 0; j < parts; j++) {
      const theta =
        (i % 2 === 0 ? 1 : -1) * 22 * (1 - progress) +
        (inner ? sign * 83.6 : Math.sign(i % 2 === 0 ? 1 : -1) * 5) * progress;
      const length = 1 / parts;
      pieces.push({ index: i, start: i + j * length, length, theta, x, z });
      x += length * Math.cos((theta * Math.PI) / 180);
      z -= length * Math.sin((theta * Math.PI) / 180);
      if (inner) sign *= -1;
    }
  }
  return { pieces, width: x };
}
