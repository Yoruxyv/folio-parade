import type { Profile } from './profile';
import type { Release, State } from './examples';

export const states: State[] = ['valid', 'duplicate', 'corrected'];

export function validate(profile: Profile, releases: Release[]) {
  function requireText(value: string, field: string) {
    if (!value?.trim()) throw Error('Missing text in ' + field);
  }
  for (const key of ['name', 'headline', 'summary'] as const) requireText(profile[key], key);
  if (profile.docs && new URL(profile.docs).protocol !== 'https:') throw Error('Use HTTPS for docs');
  if (!releases.length) throw Error('Provide at least one release');
  const seen = new Set<string>();
  for (const r of releases) {
    for (const key of ['id', 'version', 'file', 'setup', 'install', 'command'] as const) requireText(r[key], r.id + '.' + key);
    if (seen.has(r.id) || !/^[a-z][a-z0-9-]*$/.test(r.id)) throw Error('Check release ID ' + r.id);
    seen.add(r.id);
    if (/[/\\]/.test(r.file) || (r.binary && !/^[\w-][\w.-]*$/.test(r.binary))) throw Error('Use plain filenames in ' + r.id);
    if (!r.reference.length) throw Error('Supply a reference entry for ' + r.id);
    for (const entry of r.reference) {
      requireText(entry.title, r.id + '.reference.title');
      requireText(entry.body, r.id + '.reference.body');
    }
    for (const state of states) {
      const item = r.cases[state];
      const path = r.id + '.' + state;
      for (const key of ['label', 'input', 'output', 'note'] as const) requireText(item?.[key], path + '.' + key);
      if (item.command !== undefined) requireText(item.command, path + '.command');
      if (item.mark && !item.input.includes(item.mark)) throw Error('Check highlight in ' + path);
      if (!Number.isInteger(item.exit) || item.exit < 0 || (item.exit > 0) !== (state === 'duplicate')) throw Error('Check exit code for ' + path);
    }
  }
}
