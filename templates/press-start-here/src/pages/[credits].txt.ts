import type { APIRoute } from 'astro'
import { game, assets } from '../press'

export function getStaticPaths() { return assets.length ? [{ params: {credits: "credits"} }] : [] }
export const GET: APIRoute = () => new Response([
  game.title, game.studio, game.press, game.kitUrl,
  game.sample && 'Fictional press kit. Sample terms only.',
  'Any unlisted use requires separate permission.',
  ...assets.map(item => [
    '', item.file, item.source, item.credit,
    ...game.uses.filter(use => item.uses.includes(use.id)).map(use => use.label + ' — ' + use.terms),
  ].join('\n')),
].filter(Boolean).join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
