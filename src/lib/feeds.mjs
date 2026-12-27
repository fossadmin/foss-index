// Build-time RSS plus a pure OPML serializer also used in the browser.
export const feedOrigin = 'https://fossindex.org';
export const toolFeedPath = id => /^tools\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) ? `/feeds/${id}.xml` : null;
const xml = value => String(value).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&apos;' })[c]);
const url = path => new URL(path, feedOrigin).href;
const date = value => {
  if (!value) return null;
  const d = new Date(value);
  return Number.isFinite(d.valueOf()) ? d.toUTCString() : null;
};
const webLink = value => {
  try { const u = new URL(value); return ['https:', 'http:'].includes(u.protocol) ? u.href : null; }
  catch { return null; }
};
export function listingItems(tools) {
  return tools.filter(tool => toolFeedPath(tool.id) && date(tool.data.added)).map(tool => ({
    title: `New listing: ${tool.data.title}`, description: tool.data.description,
    date: date(tool.data.added), link: url(tool.href), id: `fossindex:listing:${tool.id}`,
  })).sort((a, b) => Date.parse(b.date) - Date.parse(a.date) || a.id.localeCompare(b.id));
}
export function releaseItems(tool) {
  const r = tool.release;
  const link = webLink(r?.url), published = date(r?.date);
  if (!r?.version || !published || !link || !toolFeedPath(tool.id)) return [];
  return [{ title: `${tool.data.title}: ${r.version}`, description: 'Release recorded by the FOSS Index. See the upstream release for details.',
    date: published, link, id: `fossindex:release:${tool.id}:${r.version}` }];
}
export function allItems(tools) {
  return [...listingItems(tools), ...tools.flatMap(releaseItems)]
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date) || a.id.localeCompare(b.id)).slice(0, 200);
}
export function rssResponse({ title, description, path, page = '/', items }) {
  const body = items.map(item => `<item><title>${xml(item.title)}</title><link>${xml(item.link)}</link><guid isPermaLink="false">${xml(item.id)}</guid><pubDate>${xml(item.date)}</pubDate><description>${xml(item.description)}</description></item>`).join('\n');
  const text = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>\n<title>${xml(title)}</title><description>${xml(description)}</description><link>${xml(url(page))}</link>\n<atom:link href="${xml(url(path))}" rel="self" type="application/rss+xml"/>\n${body}\n</channel></rss>\n`;
  return new Response(text, { headers: {'Content-Type':'application/rss+xml; charset=utf-8'} });
}
export function savedOpml(savedIds, tools, includeNew = false) {
  const known = new Map(tools.filter(tool => toolFeedPath(tool.id)).map(tool => [tool.id, tool.title]));
  const rows = [...new Set(savedIds)].filter(id => known.has(id)).map(id => ({ title: known.get(id), path: toolFeedPath(id), page: `/${id}/` }));
  if (includeNew) rows.push({ title: 'FOSS Index: Recently added', path: '/feeds/new.xml', page: '/recent/' });
  const lines = rows.map(row => `<outline type="rss" text="${xml(row.title)}" title="${xml(row.title)}" xmlUrl="${xml(url(row.path))}" htmlUrl="${xml(url(row.page))}"/>`).join('\n');
  return { count: rows.length, text: `<?xml version="1.0" encoding="UTF-8"?>\n<opml version="2.0"><head><title>FOSS Index subscriptions</title></head><body>\n${lines}\n</body></opml>\n` };
}
