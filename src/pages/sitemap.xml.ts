import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { ORDERS } from '../data/orders';
import { SITE, absUrl } from '../lib/site';

const esc = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const GET: APIRoute = async ({ site }) => {
  const jobs = (await getCollection('jobs')).sort((a, b) => a.data.no - b.data.no);
  const latest =
    jobs
      .map((j) => j.data.updated.toISOString().slice(0, 10))
      .sort()
      .pop() ?? SITE.updated;

  const entries: { loc: string; lastmod: string; priority: string; changefreq: string }[] = [
    { loc: absUrl('/', site), lastmod: latest, priority: '1.0', changefreq: 'weekly' },
    ...ORDERS.map((o) => ({
      loc: absUrl(`/orders/${o.slug}/`, site),
      lastmod: latest,
      priority: '0.9',
      changefreq: 'weekly',
    })),
    { loc: absUrl('/data/', site), lastmod: latest, priority: '0.9', changefreq: 'weekly' },
    { loc: absUrl('/lexicon/', site), lastmod: latest, priority: '0.85', changefreq: 'weekly' },
    { loc: absUrl('/appendix/', site), lastmod: latest, priority: '0.85', changefreq: 'monthly' },
    { loc: absUrl('/plates/', site), lastmod: latest, priority: '0.8', changefreq: 'monthly' },
    { loc: absUrl('/guide/', site), lastmod: latest, priority: '0.8', changefreq: 'monthly' },
    ...jobs.map((job) => ({
      loc: absUrl(`/jobs/${job.id}/`, site),
      lastmod: job.data.updated.toISOString().slice(0, 10),
      priority: '0.9',
      changefreq: 'monthly',
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) => `  <url>
    <loc>${esc(e.loc)}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
