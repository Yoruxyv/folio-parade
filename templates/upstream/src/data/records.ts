import type { Contribution, Event, Step } from './contributions';
import type { Profile } from './profile';

export const credit: Record<Step,string> = {
  Proposal:'Author', Review:'Reviewer', Revision:'Author', Report:'Reporter', Merge:'Maintainer', Release:'Publisher',
};
export const status: Record<Step,string> = {
  Proposal:'Proposed', Review:'Reviewed', Revision:'Revised', Report:'Reported', Merge:'Merged', Release:'Released',
};
export const date = (day: string) => new Date(day).toLocaleDateString('en-GB', {timeZone:'UTC',day:'numeric',month:'short',year:'numeric'});
export const noteId = (c: Contribution, e: Event) => 'source-' + c.id + '-' + e.id;
export const href = (c: Contribution, e: Event) => e.url ?? '#' + noteId(c,e);

export function prepare(profile: Profile, work: Contribution[]) {
  const seen = new Set<string>(['top', 'sources', 'index']);
  const checkId = (id:string) => {
    if (seen.has(id) || !/^[a-z][a-z0-9-]*$/.test(id)) throw Error('Check unique ID ' + id);
    seen.add(id);
  };
  const text = (input:string, key:string) => {
    if (!input?.trim()) throw Error('Missing text for ' + key);
  };
  const link = (url:string) => {
    const u = new URL(url);
    if (u.protocol !== 'https:' || u.username || u.password) throw Error('Use a public HTTPS link');
  };
  text(profile.name,'name');
  text(profile.bio,'bio');
  if (profile.website) { link(profile.website.url); text(profile.website.title,'website title'); }
  if (!work.length) throw Error('Add at least one public contribution');
  return work.map(c => {
    checkId(c.id);
    checkId("title-" + c.id);
    for (const key of ['role','title','part','repository'] as const) text(c[key],c.id + '.' + key);
    if (c.correction) {
      text(c.correction.from, c.id + '.from');
      text(c.correction.to, c.id + '.to');
    }
    if (!c.events.length) throw Error('Source required for ' + c.id);
    let last = '';
    let merge: Event | undefined;
    let release: Event | undefined;
    for (const e of c.events) {
      checkId(noteId(c,e));
      if (!e.id || !Object.hasOwn(credit, e.step)) throw Error('Check event in ' + c.id);
      for (const key of ['by','source','text'] as const) text(e[key], c.id + '.' + e.id + '.' + key);
      if (e.url !== undefined) link(e.url);
      else if (!profile.example) throw Error('Public source URL required for ' + c.id + '.' + e.id);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date) || !Number.isFinite(Date.parse(e.date)) ||
          new Date(e.date).toISOString().slice(0,10) !== e.date || e.date < last) throw Error('Check dates for ' + c.id);
      last = e.date;
      if (release || (merge && e.step !== 'Release')) throw Error('Place the decision last in ' + c.id);
      if (e.step === 'Merge') merge = e;
      if (e.step === 'Release') {
        if (!merge || (e.url && merge.url === e.url)) throw Error('A release needs a merge and its own evidence in ' + c.id);
        release = e;
      }
    }
    const discussion = c.events.filter(e=>e.step !== 'Merge' && e.step !== 'Release');
    const review = discussion.findLast(e=>e.step === 'Review');
    const decision = merge ?? review ?? c.events[c.events.length-1];
    const collaborator = discussion.find(e=>['Proposal','Review'].includes(e.step) && e.by !== profile.name && e.by !== decision.by);
    return { ...c, decision, release, review, discussion, collaborator };
  });
}
