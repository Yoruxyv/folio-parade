import { readFile, lstat } from 'node:fs/promises'
import { resolve } from 'node:path'
import { imageMetadata } from 'astro/assets/utils'
import { profile } from './profile'
import { ecology, puzzle } from './examples'

export const game = process.env.P4_OWNER === '2' ? puzzle : process.env.P4_OWNER === '3' ? ecology : profile
const ids = new Set(game.uses.map(u => u.id))
if ((game.files.length && !ids.size) || game.uses.length !== ids.size || game.uses.some(u => !/^[a-z][a-z0-9-]*$/.test(u.id) || !u.label.trim() || !u.terms.trim())) {
  throw new Error('Provide a unique lowercase id, label and terms for each use.')
}
if (new Set(game.files.map(f => f.file)).size !== game.files.length) {
  throw new Error('List cleared files with unique names.')
}
if (!game.platforms.length || !game.press || !game.kitUrl.endsWith('/') ||
    [game.kitUrl, ...game.stores?.map(s => s.url) ?? [], ...[game.trailer,game.community?.url].filter((s):s is string=>!!s)].some(url => new URL(url).protocol !== 'https:')) {
  throw new Error('Check platforms, contact and HTTPS URLs. End kitUrl with a slash.')
}

const base = import.meta.env.BASE_URL.replace(/\/$/, '') + '/'
export const fileUrl = (file: string) => base + 'media/' + file
export const mail = (subject: string) => 'mailto:' + game.press + '?subject=' + encodeURIComponent(game.title + ' — ' + subject)

if (!game.shots.length || game.shots.some(s => !s.title.trim() || !s.caption.trim() || !s.alt.trim())) {
  throw new Error('Each game needs at least one captioned image and an alternative description.')
}
if (game.files.some(f => !f.title.trim() || !f.credit.trim() || !f.alt.trim() || !f.uses.length || f.uses.some(id => !ids.has(id)))) {
  throw new Error('Check file title, alt text, credit and allowed uses.')
}

// Publish only what an owner explicitly references. A gallery entry never grants press rights.
const art = game.artwork
const files = new Set([
  ...game.files.map(f => f.file), ...game.shots.map(s => s.file),
  ...(art ? [art.background, art.title, art.subject].filter((f):f is string => !!f) : []),
])
export const media = await Promise.all([...files].map(async file => {
  if (!/^[a-z0-9][a-z0-9_-]*\.(png|jpe?g|webp)$/.test(file)) throw new Error('Check name of ' + file)
  const path = resolve('src/art', file)
  if (!(await lstat(path)).isFile()) throw new Error('Provide a local file for ' + file)
  const bytes = await readFile(path)
  const { width, height, format } = await imageMetadata(bytes, file)
  if (format !== file.split('.').pop()!.replace('jpeg','jpg')) throw new Error('Wrong file extension for ' + file)
  return {
    file, bytes, width, height, format: format.toUpperCase(), url: fileUrl(file),
    source: new URL('media/' + file, game.kitUrl).href,
    size: new Intl.NumberFormat('en-US').format(bytes.byteLength) + ' bytes',
  }
}))
export const image = (file:string) => media.find(f => f.file === file)!
// Derive only the screenshot sizes used by the selector and gameplay guide.
// Original files stay available for zoom, social previews and press downloads.
export const previews = media.flatMap(item => {
  if (!game.shots.some(shot => shot.file === item.file)) return []
  const widths = game.shots.length > 1 ? [240, 800] : game.artwork ? [240] : []
  return widths.filter(width => width < item.width).map(width => ({
    item, width, name: width + '-' + item.file,
  }))
})
export function candidates(file: string) {
  const shot = image(file)
  const sources = previews.filter(p => p.item === shot).map(p => base + 'previews/' + p.name + '.webp ' + p.width + 'w')
  return [...sources, shot.url + ' ' + shot.width + 'w'].join(', ')
}

export const assets = game.files.map(item => ({ ...image(item.file), ...item }))
export const logo = assets.find(item => item.file === game.wordmark)
if (game.wordmark && !logo) throw new Error('Choose wordmark from your list of public files or omit it.')

// A single photo needs a concise list of conditions, even when it has multiple uses.
export const filter = assets.length > 1 && game.uses.length > 1 &&
  assets.some(item => game.uses.some(use => !item.uses.includes(use.id)))
const groups = game.uses.map(use => ({
  use, items: assets.filter(item => item.uses.includes(use.id)),
  excluded: assets.filter(item => !item.uses.includes(use.id)),
}))
export const panels = filter
  ? groups.sort((a, b) => Number(!a.items.length) - Number(!b.items.length))
  : [{ use: undefined, items: assets, excluded: [] }]
