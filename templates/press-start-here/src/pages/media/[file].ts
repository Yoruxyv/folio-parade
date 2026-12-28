import type { APIRoute } from 'astro'
import { media } from '../../press'

// A public allowlist. No directory scan or raw, visitor-supplied filesystem paths.
export function getStaticPaths() {
  return media.map(({ file }) => ({ params: { file } }))
}
export const GET: APIRoute = ({ params }) => {
  const item = media.find(asset => asset.file === params.file)
  if (!item) return new Response(null, { status: 404 })
  return new Response(new Uint8Array(item.bytes), {
    headers: { 'Content-Type': 'image/' + item.format.toLowerCase().replace('jpg', 'jpeg') },
  })
}
