import type { Pair, Run, Reading } from "../lib/traces.ts";

// An educational event model. A commit becomes visible only at its final tick.
// Integer microseconds let the two clocks share exact row-visibility boundaries.
export function model(cost: number, label: string): Pair {
  function buildRun(name: string, size: number, commitUs: number): Run {
    const samples: Reading[] = [];
    let work = 0;
    let next = 10000;
    for (let ms = 0; ms <= 6000; ms += 5) {
      while (work < 10000 && next <= ms * 1000) {
        work += work < 2000 ? 50 : size;
        next += work < 2000 ? 10000 : commitUs;
      }
      samples.push({ at: ms, work });
      if (work === 10000) break;
    }
    return {
      name,
      task: "Import a season of lap times",
      setup: "Training fixture 01 / identical input and empty database",
      unit: "rows",
      total: 10000,
      samples,
    };
  }
  return {
    label,
    synthetic: true,
    a: buildRun("Single", 1, 250),
    b: buildRun("Batch", 50, cost * 1000),
    method:
      "Both runs accept 50 rows every 10 ms through row 2,000. A then commits one row every 250 microseconds. B commits 50 rows every " +
      cost +
      " ms. The model counts committed rows every 5 ms. Finish times are the first complete samples. These figures describe the model only.",
  };
}
