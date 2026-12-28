import type { MarkdownInstance } from "astro";
import { projects } from "./projects";
import { profile } from "./profile";

type Entry = {
  id: string;
  title: string;
  date: string;
  summary: string;
  refs?: { project: string; release?: string }[];
  publication?: { label: string; url?: string };
  aliases?: string[];
  corrects?: string;
};

const seen = new Set(["writing","projects","about","top","content"]);
function claim(id: string) {
  if (!/^[a-z0-9-]+$/.test(id) || seen.has(id)) throw Error("Duplicate or invalid address " + id);
  seen.add(id);
}
function validDate(value: string) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
      new Date(value).toISOString().slice(0,10) !== value) throw Error("Use a real quoted date in YYYY-MM-DD format");
}
function validateURL(url?: string) {
  if (url !== undefined && new URL(url).protocol !== "https:") throw Error("Use an absolute HTTPS address");
}
// The collection passes the full demo directory. A standalone journal uses its own profile.
const url = process.env.SITE_URL || profile.site;
const directory = URL.parse(url);
if (!directory || directory.protocol !== "https:" || directory.username || directory.password ||
    !url.endsWith("/") || directory.search || directory.hash)
  throw Error("Use an absolute HTTPS directory ending in / for SITE_URL or profile.site, without a query or fragment.");
export const site = directory.href;
export const address = (id:string) => new URL("#note-" + id, site).href;
export const format = (date:string, style:Intl.DateTimeFormatOptions={day:"numeric",month:"short",year:"numeric"}) =>
  new Intl.DateTimeFormat(profile.lang,{...style,timeZone:"UTC"}).format(new Date(date));
export const revID = (project:string, release:string) => "rev-" + project + "-" + release;
for (const p of projects) {
  claim("project-" + p.id);
  validateURL(p.url);
  p.aliases?.forEach(claim);
  for (const r of p.releases ?? []) {
    claim(revID(p.id,r.id));
    if (r.date) validDate(r.date);
    validateURL(r.url);
  }
}

const files = import.meta.glob<MarkdownInstance<Entry>>("../entries/*.md", {eager:true});
export const entries = Object.values(files).map(({frontmatter:e, Content, rawContent}) => {
  if (!e.id || !e.title || !e.summary || (!e.publication && !rawContent().trim())) throw Error("Incomplete entry " + e.id);
  claim("note-" + e.id);
  claim("at-" + e.id);
  e.aliases?.forEach(claim);
  validDate(e.date);
  validateURL(e.publication?.url);
  const links = (e.refs ?? []).map(ref => {
    const project = projects.find(p => p.id === ref.project);
    if (!project) throw Error("Unknown project on " + e.id);
    const release = project.releases?.find(r => r.id === ref.release);
    if (ref.release !== undefined && !release) throw Error("Unknown release on " + e.id);
    return {
      project, release,
      href: "#" + (release ? revID(project.id,release.id) : "project-" + project.id),
    };
  });
  return {...e, links, Content, month:e.date.slice(0,7)};
}).sort((a,b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
if (!entries.length) throw Error("Add a dated Markdown entry.");
export type Note = (typeof entries)[number];
export const issues = [...new Set(entries.map(e => e.month))].map(month => {
  claim("issue-" + month);
  return {month, date:month+"-01", notes:entries.filter(e => e.month === month)};
});
export const corrections = (entry: Note) => entries.filter(n => n.corrects === entry.id);
export const original = (entry: Note) => entries.find(n => n.id === entry.corrects);
for (const entry of entries) {
  if (entry.corrects && !(original(entry) && original(entry)!.date < entry.date)) throw Error("A correction must reference an earlier note on " + entry.id);
}
