import sharp from "sharp";
import { catalog } from "../../catalog";

export function getStaticPaths() {
  return catalog.map(({ slug }) => ({ params: { slug } }));
}

// A small print for the fan and index. The grid upgrades to the existing 480px asset when in view.
export async function GET({ params }: { params: { slug: string } }) {
  const print = await sharp("public/previews/" + params.slug + "-small.webp")
    .resize(240).avif({ quality: 49, effort: 3 }).toBuffer();
  return new Response(new Uint8Array(print), { headers: { "Content-Type": "image/avif" } });
}
