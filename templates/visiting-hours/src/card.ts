import { profile } from "./profile";
import { student, independent } from "./examples";
import { http } from "./owner";

export const card = process.env.P4_OWNER === "2" ? student : process.env.P4_OWNER === "3" ? independent : profile;
const {name, introduction, links, email, linkBack} = card;
if(!name.trim() || !introduction.trim() || !links.length) throw Error("Supply a name, sentence and link.");
for(const l of links){
  if(!l.label.trim()) throw Error("Link label is empty.");
  http(l.href);
}
if(email && !/^[^@\s?]+@[^@\s?]+$/.test(email))throw Error("Add a valid email address or omit it.");
const words = name.trim().split(/\s+/u);
const split = card.breakAfter ?? Math.ceil(words.length/2);
export const lines = [words.slice(0,split).join(" "),words.slice(split).join(" ")].filter(Boolean);
function glyphs(s: string) {
  return Array.from(new Intl.Segmenter(undefined, {granularity:"grapheme"}).segment(s), p=>p.segment);
}
export const initials = (words.length>1 ? glyphs(words[0])[0]+glyphs(words.at(-1)!)[0] : glyphs(words[0]).slice(0,2).join("")).toLocaleUpperCase();
export const measure = (s:string)=>glyphs(s).reduce((w,g)=>w+(/[ilIjt.]/.test(g) ? .38 : /[mwMW]/.test(g) ? .99 : /[^\u0000-\u024F]/.test(g) ? 1.04 : .65),0);
export const esc = (str:string) => str.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
function publicAddress(){
  if(!linkBack)return;
  const u=http(process.env.SITE_URL || linkBack.url);
  if(u.search||u.hash)throw Error("Use the public home URL without a query or hash.");
  if(!u.pathname.endsWith("/"))u.pathname+="/";
  return u.href;
}
export const url=publicAddress();
export const label=linkBack?.label?.trim() || initials;
if(linkBack && measure(label)>5.2)throw Error("Shorten the badge label to fit 88 pixels, or leave it out for initials.");
export const base=import.meta.env.BASE_URL.replace(/\/?$/, "/");
export const badgeLink = url ? '<a href="'+esc(url)+'"><img src="'+esc(new URL("button.svg",url).href)+'" width="88" height="31" alt="'+esc(name)+'"></a>' : "";
export const textLink = url ? '<a href="'+esc(url)+'">'+esc(name)+'</a>' : "";
