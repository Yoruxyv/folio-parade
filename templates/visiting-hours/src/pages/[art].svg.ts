import type { APIRoute } from "astro";
import { url, card, esc, label, measure } from "../card";
// A separately inked, low-detail miniature. Live SVG text is escaped.
export function getStaticPaths() { return url ? [{params:{art:"button"}}] : [] }
export const GET: APIRoute = () => {
  const size = Math.min(14, Math.floor(48/measure(label)));
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="88" height="31" viewBox="0 0 88 31" role="img" aria-labelledby="t">'+
    '<title id="t">'+esc(card.name)+'</title>'+
    '<path fill="#ffe6d9" stroke="#711330" stroke-width="2" d="M1 1H87V30H1Z"/>'+
    '<path fill="#fd989d" d="M3 3h27v25H3z"/><circle cx="22" cy="10" r="5" fill="#fff8d1"/>'+
    '<path fill="#74132c" d="M3 22 14 9 30 24v4H3Z"/><path d="m9 15 5-6 6 6-5-2-1 3-1-3zM3 24h27v1H3zm12 2h12v1H15z" fill="#ffe6d9"/>'+
    '<text x="58" y="16" fill="#711330" text-anchor="middle" dominant-baseline="central" font-family="Arial, sans-serif" font-weight="bold" font-size="'+size+'">'+esc(label)+'</text></svg>';
  return new Response(svg,{headers:{"Content-Type":"image/svg+xml;charset=utf-8"}});
};
