// A sequential exercise. The store lives only for the duration of this call.
export function replay(key: string, first: string) {
  const stored = new Map<string, string>();
  function submit(id: string, next: string) {
    if (!stored.has(id)) stored.set(id, next);
    return stored.get(id)!;
  }
  const created = submit(key, first);
  const retried = submit(key, "unused");
  return { created, retried, count: stored.size };
}
