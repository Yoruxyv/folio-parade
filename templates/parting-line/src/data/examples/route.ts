// Each destination lists the rail lines serving it.
export function sharedLines(a: string[], b: string[]) {
  return a.filter(line => b.includes(line)).sort();
}
