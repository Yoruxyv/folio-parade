import { entries, address, corrections, original } from "../data/journal";
import { profile } from "../data/profile";

const xml = (s:string) => s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
export function GET() {
  const items = entries.map(n => {
    const url = xml(address(n.id));
    const old = original(n);
    const description = [
      n.summary,
      n.publication?.label,
      old && "Corrects “" + old.title + "”.",
      ...corrections(n).map(c => "Updated guidance in “" + c.title + "” (" + c.date + ")."),
    ].filter(Boolean).join(" ");
    return `<item>
      <title>${xml(n.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(n.date).toUTCString()}</pubDate>
      <description>${xml(description)}</description>
    </item>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
  <title>${xml(profile.title)} · ${xml(profile.name)}</title>
  <link>${xml(profile.site)}</link>
  <atom:link href="${xml(profile.site)}rss.xml" rel="self" type="application/rss+xml" />
  <description>${xml(profile.bio)}</description>
  <language>${xml(profile.lang)}</language>
  ${items.join("\n")}
</channel></rss>`, {headers:{"Content-Type":"application/rss+xml; charset=utf-8"}});
}
