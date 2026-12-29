import {statSync} from 'node:fs'
import {resolve} from 'node:path'
import {owner as primary} from '../data/owner'
import {examples} from '../data/examples'
import type {Piece} from '../data/types'

export const owner = examples[process.env.P4_OWNER ?? '1'] ?? primary

function publicLink(address:string) {
  try {
    // Do not print malformed authorities that URL would silently repair.
    if (!/^https:\/\/[^/?#@\s\\]+(?:[/?#][^\s\\]*)?$/i.test(address)) return
    const url=new URL(address)
    const host=url.hostname.toLowerCase().replace(/\.$/,'')
    const parts=host.split('.')
    const valid = host.length<=253 && parts.length>1 &&
      parts.every(label=>label.length<=63 && /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(label)) &&
      /^[a-z]/.test(parts.at(-1) ?? '') &&
      !/(^|\.)(localhost|example|invalid|test|internal|local|home|home\.arpa|lan|example\.(com|org|net))$/.test(host)
    return valid ? url : undefined
  } catch {return undefined}
}

// One decision for links, accessible text, printed artwork and PNG metadata.
// Preserve the exact spelling of the supplied path and fragment.
function flyerLink({publish, destination, label}:Piece['flyer']) {
  if (publish !== true) return
  const url = publicLink(destination)
  if (!url || Array.from(destination).length > 114) return
  return {destination, label: label?.trim() || 'Destination · ' + url.hostname}
}

function stock(p:Piece) {
  if(p.image?.display !== true || !/^[a-z\d_-]+\.(png|jpg|jpeg|webp|svg)$/i.test(p.image.file)) return
  const path = resolve('src/stock',p.image.file)
  return statSync(path, {throwIfNoEntry:false})?.isFile() ? path : undefined
}

// Keep the key compact even if the print can fit a longer headline.
function keyFor(p:Piece){
  const name=p.name.trim()
  if(!name) throw new Error('Enter a project name for '+p.id)
  if (p.key?.trim()) return p.key.trim()
  const letters=Array.from(new Intl.Segmenter().segment(name),s=>s.segment)
  if(letters.length<=14) return name
  const stub=letters.slice(0,14).join('').split(/ [—–-] /)[0].trim()
  const space=stub.lastIndexOf(' ')
  return space>5 && letters[14]!==' ' ? stub.slice(0,space) : stub
}

// A single public stock URL serves every use of a file. Do not publish
// conflicting display permissions by silently choosing the more permissive one.
const withheld = new Set(owner.projects.flatMap(({image}) =>
  image && image.display !== true ? [image.file.toLowerCase()] : [],
))
const seen=new Set(['work','about','main','index','all','person'])
export const entries=owner.projects.map((p,i)=>{
  if(!/^[a-z][a-z\d-]*$/.test(p.id) || seen.has(p.id) || /^(case|output|name)-/.test(p.id))
    throw new Error('Choose a unique project slug for '+p.name)
  seen.add(p.id)
  if (p.image?.display === true && withheld.has(p.image.file.toLowerCase()))
    throw new Error('Conflicting display permissions for '+p.image.file)
  for (const x of [p.site,p.source]) if(x && !publicLink(x)) throw new Error('Invalid project link for '+p.name)
  const link = flyerLink(p.flyer)
  const image = stock(p)
  const key = keyFor(p)
  // A long name can shrink to one generic word on the key. Use both
  // lines of the poster, respecting a deliberate key or headline.
  const firstPair = p.name.trim().split(/\s+[—–-]\s+/)[0].split(/\s+/).slice(0,2)
  const headline = p.flyer.headline?.trim() || (
    !p.key?.trim() && key!==p.name.trim() && firstPair.length===2 &&
    firstPair.every(word=>Array.from(word).length<=14) ? firstPair.join(' ') : key
  )
  return {
    p:{...p, key}, headline, number: String(i+1).padStart(2,'0'),
    link, image,
    printImage: link && p.image?.derivative === true ? image : undefined,
  }
})
if(!entries.length) throw new Error('Copy Night requires one project')
for(const link of owner.links??[]) if(!publicLink(link.url)) throw new Error('Invalid profile link for '+link.label)

