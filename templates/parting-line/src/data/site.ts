import { existsSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { profile } from './profile';
import { community, firmware } from './alternatives';
import type { ImageFile, Link, Owner } from './schema';

const selection = process.env.P4_OWNER;
export const owner: Owner =
  selection === '2' ? firmware : selection === '3' ? community : profile;

const ids = new Set(['top','work','about','main','experience','profile']);
if (!owner.projects.length) throw new Error('Add at least one project to your profile.');
for (const work of owner.projects) {
  if (!/^[a-z][a-z0-9-]*$/.test(work.id)) {
    throw new Error('Use a stable lowercase project slug for ' + work.title);
  }
  for (const id of [work.id, ...['case', 'part', 'toggle', 'toggle-label', 'title', 'proof', 'source'].map(s => work.id + '-' + s)]) {
    if (ids.has(id)) throw new Error('Duplicate or reserved fragment: ' + id);
    ids.add(id);
  }
}
export const sequence = (n: number) => String(n + 1).padStart(2, '0');
export const color = (value: string) =>
  /^#[a-f0-9]{6}$/i.test(value) ? value : '#eafa24';
export const links = (value?: Link[]) =>
  value?.filter(item => item.title.trim() && /^https?:\/\//i.test(item.href) && URL.canParse(item.href)) ?? [];
export const asset = (file: string) =>
  import.meta.env.BASE_URL.replace(/\/?$/, '/') + file.replace(/^\//,'');
function valid(file?: string) {
  if (!file || !/\.(gif|jpe?g|png|avif|webp|svg)$/i.test(file)) return;
  const dir = resolve('public');
  const path = resolve(dir, file);
  if (path.startsWith(dir + sep) && existsSync(path)) {
    return asset(path.slice(dir.length + 1).split(sep).map(encodeURIComponent).join('/'));
  }
}
export function image(item?: ImageFile) {
  const src = valid(item?.file);
  const big = valid(item?.large);
  return item && src ? { src, alt: item.alt, srcset: big ? src + ' 1x, ' + big + ' 2x' : undefined } : null;
}
