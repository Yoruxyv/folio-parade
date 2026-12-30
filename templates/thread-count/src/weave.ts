// Position in the received buffer for every original stripe.
export function positions(order: number[]) {
  if (
    order.length !== 12 ||
    new Set(order).size !== 12 ||
    order.some((x) => !Number.isInteger(x) || x < 0 || x >= 12)
  )
    throw Error("Use each strip number from 0 to 11 once.");
  return order.map((_, i) => order.indexOf(i));
}

// Combine adjacent stitches of the same color into one run.
export function weave(row: number) {
  const paths = Array<string>(5).fill("");
  for (let y = row * 8; y < row * 8 + 8; y++) {
    const band = Math.abs(47.5 - y);
    function ink(x: number) {
      const u = Math.abs(47.5 - x),
        v = band;
      const lattice = (n: number) => Math.abs((n % 12) - 6);
      if (u > 44 || v > 44) return (x + y) % 3 === 0 ? 2 : 0;
      if (u > 38 || v > 38)
        return lattice(x + y) + lattice(x - y + 96) < 6 ? 1 : 3;
      if (Math.min(Math.abs(u - 37), Math.abs(v - 37)) < 1) return 4;
      const d = u + v;
      if (d < 5) return 4;
      if (d < 11) return 0;
      if (Math.abs(u - v) < 3 && d < 39) return 4;
      if (Math.min(u, v) < 6 && d < 26) return 2;
      if (d < 17) return 1;
      if (d < 26) return 3;
      if (d < 29) return (x + y) % 2 ? 1 : 2;
      if (d < 34) return 0;
      if (d < 38) return 4;
      if (Math.abs(u - 27) + Math.abs(v - 27) < 5) return 0;
      if (Math.max(u, v) < 33 && d > 47) return 2;
      return 1;
    }
    for (let x = 0; x < 96;) {
      const color = ink(x),
        start = x;
      while (x < 96 && ink(x) === color) x++;
      paths[color] +=
        "M" +
        start +
        " " +
        (y % 8) +
        "h" +
        (x - start) +
        "v1h-" +
        (x - start) +
        "Z";
    }
  }
  return paths;
}
