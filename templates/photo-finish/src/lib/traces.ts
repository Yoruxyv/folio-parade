export type Reading = { at: number; work: number | null };
export type Run = {
  name: string;
  task: string;
  setup: string;
  unit: string;
  singular?: string;
  total: number;
  samples: Reading[];
};
export type Pair = {
  label: string;
  synthetic: boolean;
  method: string;
  a: Run;
  b: Run;
};
export type Split = { at: number; a: number | null; b: number | null };
export type Match = {
  available: boolean;
  reason: string;
  rows: Split[];
  first: number;
  finishA: number | null;
  finishB: number | null;
};

function check(run: Run) {
  let at = -1,
    work = -1;
  if (
    !run.task.trim() ||
    !run.setup.trim() ||
    !run.unit.trim() ||
    !Number.isFinite(run.total) ||
    run.total <= 0
  )
    return false;
  if (run.samples.length > 5000) return false;
  for (const entry of run.samples) {
    if (!Number.isSafeInteger(entry.at) || entry.at < 0 || entry.at <= at)
      return false;
    if (entry.work !== null) {
      if (
        !Number.isFinite(entry.work) ||
        entry.work < 0 ||
        entry.work < work ||
        entry.work > run.total
      )
        return false;
      work = entry.work;
    }
    at = entry.at;
  }
  return true;
}

// A timestamp is a comparison point only if both traces observed it.
// A gap stays blank. After a known finish, the lane freezes at the finish tape.
export function align(pair: Pair): Match {
  const { a, b } = pair;
  const stop = (reason: string): Match => ({
    available: false,
    reason,
    rows: [],
    first: -1,
    finishA: null,
    finishB: null,
  });
  if (!check(a) || !check(b))
    return stop(
      "Check the units, cumulative work and ordered millisecond samples.",
    );
  if (
    a.task !== b.task ||
    a.setup !== b.setup ||
    a.total !== b.total ||
    a.unit !== b.unit
  )
    return stop(
      "These runs use different conditions or units. Read them separately.",
    );
  const finishA = a.samples.find((r) => r.work === a.total)?.at ?? null;
  const finishB = b.samples.find((r) => r.work === b.total)?.at ?? null;
  const left = new Map(a.samples.map((r) => [r.at, r.work]));
  const right = new Map(b.samples.map((r) => [r.at, r.work]));
  const times = Array.from(new Set([...left.keys(), ...right.keys()])).sort(
    (x, y) => x - y,
  );
  const rows = times.map((at) => ({
    at,
    a: left.get(at) ?? null,
    b: right.get(at) ?? null,
  }));
  const shared = rows.filter((r) => r.a !== null && r.b !== null);
  const first = rows.findIndex(
    (r) => r.a !== null && r.b !== null && r.a !== r.b,
  );
  const insufficient = !shared.some(
    (r) =>
      r.at > 0 &&
      r.a !== null &&
      r.b !== null &&
      r.a < a.total &&
      r.b < b.total,
  );
  const reason =
    finishA === null || finishB === null
      ? "A finish was never recorded."
      : !shared.length || shared[0]?.at !== 0
        ? "A shared start is missing."
        : insufficient
          ? "There are no shared intermediate observations."
          : "";
  return { available: !reason, reason, rows, first, finishA, finishB };
}
export function readingAt(rows: Split[], at: number) {
  let lo = 0,
    hi = rows.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (rows[mid].at <= at) lo = mid + 1;
    else hi = mid;
  }
  return Math.max(0, lo - 1);
}
const workFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 6 });
export const number = (work: number) => workFormat.format(work);
export const clock = (ms: number) => (ms / 1000).toFixed(3) + " s";
export function unitFor(value: number, unit: string, singular?: string) {
  return value === 1
    ? (singular ?? unit.replace(/^([a-z]{3,})s$/, "$1"))
    : unit;
}
export function splitText(m: Match, unit: string, singular?: string) {
  if (m.first < 0) return "No difference in shared samples.";
  const r = m.rows[m.first];
  return (
    "At " +
    clock(r.at) +
    ", A had " +
    number(r.a!) +
    " " +
    unitFor(r.a!, unit, singular) +
    " and B had " +
    number(r.b!) +
    "."
  );
}
