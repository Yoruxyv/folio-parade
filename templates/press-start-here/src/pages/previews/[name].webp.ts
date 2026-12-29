import type { APIRoute } from 'astro'
import sharp from 'sharp'
import { previews } from '../../press'

export function getStaticPaths() {
  return previews.map(({ name }) => ({ params: { name } }))
}

export const GET: APIRoute = async ({ params }) => {
  const preview = previews.find(p => p.name === params.name)
  if (!preview) return new Response(null, { status: 404 })
  const bytes = await sharp(preview.item.bytes, { animated: true })
    .rotate().resize({ width: preview.width, withoutEnlargement: true }).webp({ quality: 84 }).toBuffer()
  return new Response(new Uint8Array(bytes), { headers: { 'Content-Type': 'image/webp' } })
}
