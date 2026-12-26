import type { Trial } from "./data/trials";
export function comparison({ runs, domain }: Trial) {
  const [a, b] = runs;
  if (!a || !b || !a.reading || !b.reading || !domain) return;
  const facts = [
    "unit",
    "metric",
    "conditionId",
    "condition",
    "method",
    "instrument",
  ] as const;
  if (facts.some((k) => !a[k]?.trim() || a[k] !== b[k])) return;
  const [lo, hi] = domain;
  const values = [a.reading, b.reading];
  if (
    !Number.isFinite(hi - lo) ||
    hi <= lo ||
    values.some(
      (v) =>
        !/^[-+]?\d+(\.\d{1,8})?$/.test(v) || Number(v) < lo || Number(v) > hi,
    )
  )
    return;
  const places = Math.min(...values.map((v) => v.split(".")[1]?.length ?? 0));
  const delta = (Number(b.reading) - Number(a.reading)).toFixed(places);
  return {
    lo,
    hi,
    unit: a.unit,
    delta,
    positions: values.map((v) => (100 * (Number(v) - lo)) / (hi - lo)),
  };
}
