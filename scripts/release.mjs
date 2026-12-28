import { lstatSync, mkdirSync, mkdtempSync, renameSync, rmSync } from "node:fs";
import { join } from "node:path";

// Keep staging on the same filesystem as dist. Exclusive creation also serializes
// collection builds, including the per-project Astro caches they would share.
export async function assemble(showcase, build) {
  const work = join(showcase, ".collection-build");
  const previous = join(work, "previous");
  const dist = join(showcase, "dist");
  try {
    mkdirSync(work);
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
    throw new Error(`Build in progress or interrupted. Check ${work} and the recovery steps in README.md.`, { cause: error });
  }

  // Let the current child settle before cleaning up, even on a signal to this process alone.
  let interrupted = false;
  const stop = () => { interrupted = true; };
  const check = () => {
    if (interrupted) throw new Error("Collection build interrupted");
  };
  process.on("SIGINT", stop);
  process.on("SIGTERM", stop);
  let keep = false;
  try {
    // An orphaned compiler from a killed npm process must never write to a later build.
    const next = join(mkdtempSync(join(work, "run-")), "next");
    await build(next, check);
    check();
    const old = lstatSync(dist, { throwIfNoEntry: false });
    if (old && !old.isDirectory()) throw new Error(`Expected a directory at ${dist}`);
    if (old) renameSync(dist, previous);
    try {
      renameSync(next, dist);
    } catch (error) {
      if (old) {
        keep = true;
        renameSync(previous, dist);
        keep = false;
      }
      throw error;
    }
  } finally {
    process.off("SIGINT", stop);
    process.off("SIGTERM", stop);
    if (!keep) rmSync(work, { recursive: true, force: true });
  }
}
