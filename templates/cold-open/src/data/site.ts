import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { profile } from './profile';
import { sparse, dense } from './alternatives';
import type { Link, Project } from './schema';

export const owner = process.env.P4_OWNER === '2' ? sparse : process.env.P4_OWNER === '3' ? dense : profile;
const ids = new Set<string>();
if (!owner.projects.length) throw new Error('Add at least one project in profile.ts');
for (const project of owner.projects) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.id) || ids.has(project.id)) {
    throw new Error('Use a unique lowercase project ID with optional hyphens. Check ' + project.id);
  }
  ids.add(project.id);
}
export const asset = (path = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + path;
export const work = (id: string) => asset('work/' + id + '/');
export const imageFor = (project: Project) => {
  const image = project.image;
  if (!image || image.file.includes('..') || !existsSync(join('public', image.file))) return;
  return { src: asset(image.file), alt: image.alt };
};
export const safe = (url?: string) => url && /^https?:\/\//i.test(url) ? url : undefined;
export const links = (item: { github?: string; links?: Link[] }) => [
  ...(item.github ? [{ url: item.github, label: 'GitHub' }] : []),
  ...(item.links ?? []),
].filter(link => safe(link.url));
export const number = (index: number) => String(index + 1).padStart(2, '0');
