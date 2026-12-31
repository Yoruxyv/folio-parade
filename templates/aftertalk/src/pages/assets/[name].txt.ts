import type { APIRoute } from 'astro'
import { events } from '../../data/events'

// Unlike public/, these files ship only with the completed talk that uses them.
export function getStaticPaths() {
  const handouts = import.meta.glob<string>('../../handouts/*.txt', {
    query: '?raw', import: 'default', eager: true,
  })
  const published = new Set(events.filter(e => e.status === 'completed')
    .flatMap(e => e.sessions.flatMap(s => s.resources?.map(r => r.href) ?? [])))
  return Object.entries(handouts).flatMap(([file, text]) => {
    const filename = file.slice(file.lastIndexOf('/') + 1)
    return published.has('assets/' + filename)
      ? [{ params: { name: filename.slice(0, -4) }, props: { text } }]
      : []
  })
}

export const GET: APIRoute = ({ props }) =>
  new Response(props.text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
