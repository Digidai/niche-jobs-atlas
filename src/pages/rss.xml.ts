import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { parseEntry } from '../lib/entry';
import { RARITY, SITE, absUrl, pad } from '../lib/site';

const esc = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const GET: APIRoute = async ({ site }) => {
  const jobs = (await getCollection('jobs')).sort((a, b) => b.data.no - a.data.no);
  const home = absUrl('/', site);
  const feedUrl = absUrl('/rss.xml', site);

  const items = jobs
    .map((job) => {
      const { data } = job;
      const entry = parseEntry(job.body ?? '', job.id);
      const link = absUrl(`/jobs/${job.id}/`, site);
      const summary = `${data.hook}｜所属：${data.order}｜稀有度：${RARITY[data.rarity].label}（${data.population}）｜分类地位：${data.status}｜引用来源：${entry.sources.length} 条。`;
      return `    <item>
      <title>${esc(`No. ${pad(data.no)} ${data.name}（${data.en}）`)}</title>
      <link>${esc(link)}</link>
      <guid isPermaLink="true">${esc(link)}</guid>
      <category>${esc(data.order)}</category>
      <pubDate>${data.updated.toUTCString()}</pubDate>
      <description>${esc(`${summary}\n\n${entry.whatText}`)}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(`${SITE.title} · ${SITE.subtitle}`)}</title>
    <link>${esc(home)}</link>
    <atom:link href="${esc(feedUrl)}" rel="self" type="application/rss+xml" />
    <description>${esc(SITE.description)}</description>
    <language>zh-cn</language>
    <copyright>CC BY 4.0 ${esc(SITE.title)}</copyright>
    <lastBuildDate>${new Date(`${SITE.updated}T00:00:00Z`).toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
