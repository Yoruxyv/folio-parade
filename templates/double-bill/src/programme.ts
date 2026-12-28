import { profile } from './profile'
import { reader, listener } from './examples'
import type { Pair, Programme, Work } from './schema'

export const owner: Programme = ({'2': reader, '3':listener} as Record<string,Programme>)[process.env.P4_OWNER || '1'] ?? profile
const assets = import.meta.glob<string>('./art/*.{png,jpg,jpeg,webp,avif}', { eager:true, query:'?url', import:'default' })
export const asset = (filename:string) => assets['./art/' + filename]
const required = (value:string | undefined, key:string) => {
  if (!value?.trim()) throw Error('Missing ' + key)
}
function unique(set:Set<string>, value:string) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(value) || set.has(value)) throw Error('Invalid or repeated identifier ' + value)
  set.add(value)
}
function https(url: string) {
  const u = new URL(url)
  if(u.protocol !== 'https:' || u.username || u.password) throw Error('Expected a public HTTPS destination')
  return u
}
export function validate(p: Programme) {
  required(p.author, 'author')
  required(p.title, 'publication title')
  if(!p.pairs.length) throw Error('Add at least one pair')
  if(p.home) {
    const u = https(p.home)
    if(!p.home.endsWith('/') || u.search || u.hash) throw Error('Home must be a directory with a trailing slash')
  }
  if(p.contact) { required(p.contact.label,'contact label'); https(p.contact.url) }
  const ids = new Set<string>(), slugs = new Set<string>()
  for(const work of p.works) {
    unique(ids, work.id)
    required(work.title, 'title')
    required(work.medium, 'medium')
    if(work.link) { required(work.link.label,'destination label'); https(work.link.url) }
  }
  for(const pair of p.pairs) {
    unique(slugs, pair.slug)
    if(!ids.has(pair.from) || !ids.has(pair.to) || pair.from===pair.to) throw Error('Check work IDs in '+pair.slug)
    required(pair.reason, 'connecting sentence')
    if(typeof pair.reverse==='string') required(pair.reverse,'return note')
    if(pair.spoiler) { required(pair.spoiler.label,'spoiler label'); required(pair.spoiler.text,'spoiler text') }
    if(pair.picture) {
      required(pair.picture.credit,'art credit')
      required(pair.picture.alt,'image description')
      if(!asset(pair.picture.file)) throw Error('Missing file in src/art for '+pair.slug)
    }
  }
}
validate(owner)
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/')
export const route = (pair: Pair, reverse = false) => base + 'pairs/' + pair.slug + '/' + (reverse ? 'reverse/' : '')
export const address = (pair:Pair, reverse = false) => owner.home && new URL(route(pair,reverse).slice(base.length),owner.home).href
export const find = (id:string): Work => owner.works.find(w => w.id===id)!
export const pick = (pair:Pair) => pair.motif ?? (Array.from(pair.slug).reduce((s,c)=>s+c.charCodeAt(0),0)%2 ? 'echo':'fold')
export const catalogue = owner.archive !== false && owner.pairs.length>1
/** Estimate a title size before the first paint. Wrapping stays enabled for other scripts. */
export function typeSize(work:Work, index:number, phone=false) {
 const bold = (work.face || (index ? 'italic' : 'bold'))==='bold'
 const weight=(word:string) => Array.from(word).reduce((n,c)=>n+(
   /[^\u0000-\u04ff]/.test(c)?1.04:bold?(/[MW]/i.test(c)?1:.764):/[iltrjI.]/.test(c)?.34:/[MW]/.test(c)?.9:/[A-Z]/.test(c)?.72:.526
 ),0)
 const line = Math.max(...work.title.trim().split(/\s+/).map(weight))
 const columns=phone && Array.from(work.title).length<=11 ? 1 : .42
 const size = Math.max(line,weight(work.title)*columns, bold?2.92:2.3)
 return Math.max(7,Math.min(44, (phone?93:94)/size))
}
