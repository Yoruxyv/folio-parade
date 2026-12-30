// A planform, never painted. Only the birds can make this silhouette visible.
// The near wing has longer primaries. The upturned head faces along the glide.
// prettier-ignore
const contour = [
  433,304, 392,252, 342,221, 271,205, 217,183, 160,146, 112,99, 129,156,
  156,186, 260,248, 99,177, 116,208, 162,243, 261,278, 114,258, 149,294,
  224,310, 275,307, 167,337, 214,348, 279,351, 354,319, 247,376, 299,363,
  344,342, 315,374, 375,361, 403,386, 441,403, 371,447, 314,472, 199,479,
  266,501, 337,491, 401,467, 346,559, 400,537, 466,453, 516,432, 558,407,
  581,369, 616,361, 670,353, 742,331, 672,323, 802,298, 858,269, 729,271,
  842,220, 889,170, 727,235, 846,129, 865,82, 798,143, 745,176, 708,226,
  658,276, 601,301, 536,307, 542,276, 570,235, 589,211, 652,194, 582,181,
  555,148, 518,136, 493,140, 475,159, 455,201,
];

export type Point = { x: number; y: number };

// Prepare evenly distributed landing sites. Each additional site favors
// an open part of the silhouette, including the narrow bill and wing tips.
export function landingSites(n: number): Point[] {
  const pool: Point[] = [];
  let seed = 8113;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let y = 76; y < 571; y += 7) {
    const hits: number[] = [];
    for (let i = 0, j = contour.length - 2; i < contour.length; j = i, i += 2) {
      const x0 = contour[j]!,
        y0 = contour[j + 1]!;
      const x1 = contour[i]!,
        y1 = contour[i + 1]!;
      if (y0 > y !== y1 > y) hits.push(x0 + ((y - y0) * (x1 - x0)) / (y1 - y0));
    }
    hits.sort((a, b) => a - b);
    for (let i = 0; i < hits.length; i += 2) {
      for (let x = hits[i]! + 7 * random(); x < hits[i + 1]!; x += 7) {
        pool.push({ x: x + random() * 6 - 3, y: y + random() * 6 - 3 });
      }
    }
  }
  const sites: Point[] = [{ x: 649, y: 194 }];
  const distance = new Float32Array(pool.length).fill(Infinity);
  while (sites.length < n) {
    const last = sites[sites.length - 1]!;
    let score = -1,
      pick = 0;
    for (let j = 0; j < pool.length; j++) {
      const p = pool[j]!;
      const dx = last.x - p.x,
        dy = (last.y - p.y) * 1.12;
      const d = Math.min(distance[j]!, dx * dx + dy * dy);
      distance[j] = d;
      if (score < d) {
        score = d;
        pick = j;
      }
    }
    sites.push(pool[pick]!);
  }
  return sites;
}

/** Match birds to nearby parts of the arriving silhouette by recursively
 * bisecting the two point clouds on the same axis. Runs on a cue only. */
export function matchSites(origin: Point[], targets: Point[]): Point[] {
  const assigned: Point[] = [];
  function divide(birds: number[], sites: Point[], axis: "x" | "y") {
    if (birds.length < 2) {
      if (birds.length) assigned[birds[0]!] = sites[0]!;
      return;
    }
    birds.sort((i, j) => origin[i]![axis] - origin[j]![axis]);
    sites.sort((a, b) => a[axis] - b[axis]);
    const middle = birds.length >> 1;
    // Three broad bands (left wing, body, right wing) should separate
    // before height differences matter.
    const next =
      birds.length === origin.length ? "x" : axis === "x" ? "y" : "x";
    divide(birds.slice(0, middle), sites.slice(0, middle), next);
    divide(birds.slice(middle), sites.slice(middle), next);
  }
  divide(
    origin.map((_, i) => i),
    targets.slice(),
    "x",
  );
  return assigned;
}
