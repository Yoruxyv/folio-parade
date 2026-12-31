// One call, two attempts.
// The store is local.
export function replay(
  key: string,
  first: string,
) {
  const stored =
    new Map<string, string>();

  function submit(next: string) {
    if (!stored.has(key)) {
      stored.set(key, next);
    }
    return stored.get(key)!;
  }

  const created = submit(first);
  const retried = submit("unused");
  return {
    created, retried,
    count: stored.size,
  };
}
