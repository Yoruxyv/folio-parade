// Each scan batch must fit on one handheld. Large jobs may need a second pass.
export function planBays(counts: number[], limit: number) {
  if (!Number.isSafeInteger(limit) || limit < 1 ||
      counts.some(n => !Number.isSafeInteger(n) || n < 1)) {
    throw new Error('Use positive whole counts and a device capacity.');
  }
  if (counts.some(n => n > limit)) return 'Split a bay first';
  const batches: number[] = [];
  for (const n of counts) {
    const last = batches.length - 1;
    if (last < 0 || batches[last] + n > limit) batches.push(n);
    else batches[last] += n;
  }
  return batches.join(' / ');
}
