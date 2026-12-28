export function reconcile(plan: string, update: string) {
  function rows(text: string) {
    const unique = new Map<string, string>();
    for (const line of text.trim().split(/\r?\n/)) {
      if (!line.trim()) continue;
      const match = line.trim().match(/^(\S+)\s+([0-2]\d:[0-5]\d)$/);
      if (!match || Number(match[2].slice(0, 2)) > 23)
        return 'Use one route and a 24-hour time per line.';
      if (unique.has(match[1])) return 'Duplicate route ' + match[1];
      unique.set(match[1], match[2]);
    }
    return unique;
  }

  const before = rows(plan);
  const after = rows(update);
  if (typeof before === 'string') return before;
  if (typeof after === 'string') return after;
  const edits: string[] = [];
  for (const [id, time] of before) {
    const revised = after.get(id);
    if (time !== revised) edits.push(id + '  ' + time + ' → ' + (revised || 'removed'));
  }
  for (const [id, time] of after) {
    if (!before.has(id)) edits.push(id + '  added   ' + time);
  }
  const unit = edits.length === 1 ? 'change' : 'changes';
  return [`${before.size} planned · ${edits.length} ${unit}`, ...edits].join('\n');
}
