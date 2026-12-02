import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { BACKLOG, EMERGING, VANISHING, VERDICTS } from '../../data/appendix';
import { ORDERS, orderOf } from '../../data/orders';
import { PLATE_ALT } from '../../data/plates';
import { parseEntry } from '../../lib/entry';
import { RARITY, SITE, TREND, absUrl, pad } from '../../lib/site';

export const GET: APIRoute = async ({ site }) => {
  const jobs = (await getCollection('jobs')).sort((a, b) => a.data.no - b.data.no);
  const parsedList = jobs.map((job) => {
    const entry = parseEntry(job.body ?? '', job.id);
    const order = orderOf(job.data.order);
    return {
      no: job.data.no,
      code: pad(job.data.no),
      slug: job.id,
      url: absUrl(`/jobs/${job.id}/`, site),
      name: job.data.name,
      aka: job.data.aka,
      en: job.data.en,
      latin: job.data.latin,
      order: {
        key: order.key,
        slug: order.slug,
        latin: order.latin,
        url: absUrl(`/orders/${order.slug}/`, site),
      },
      hook: job.data.hook,
      habitat: job.data.habitat,
      active: job.data.active,
      gear: job.data.gear,
      nemesis: job.data.nemesis,
      population: job.data.population,
      rarity: {
        score: job.data.rarity,
        label: RARITY[job.data.rarity].label,
        range: RARITY[job.data.rarity].range,
      },
      trend: {
        code: job.data.trend,
        label: TREND[job.data.trend].label,
        note: job.data.trendNote,
      },
      status: job.data.status,
      salary: job.data.salary ?? null,
      stats: job.data.stats,
      keywords: job.data.keywords,
      related: job.data.related,
      plateAlt: PLATE_ALT[job.data.no] ?? null,
      updated: job.data.updated.toISOString().slice(0, 10),
      content: {
        scene: entry.sceneText,
        what: entry.whatText,
        steps: entry.steps.map((s, i) => ({ step: i + 1, title: s.title, text: s.text })),
        lexicon: entry.lexicon.map((l) => ({ term: l.term, definition: l.text })),
        facts: entry.factsText,
        myths: entry.myths.map((m) => ({ myth: m.mythText, fact: m.factText })),
        careerPath: entry.pathText,
        faq: job.data.faq,
        sources: entry.sources,
      },
    };
  });

  const payload = {
    title: SITE.title,
    enTitle: SITE.enTitle,
    subtitle: SITE.subtitle,
    edition: SITE.edition,
    description: SITE.description,
    license: 'CC BY 4.0',
    licenseUrl: SITE.licenseUrl,
    repository: SITE.repo,
    homepage: absUrl('/', site),
    updated: SITE.updated,
    counts: {
      jobs: parsedList.length,
      orders: ORDERS.length,
      lexiconTerms: parsedList.reduce((sum, j) => sum + j.content.lexicon.length, 0),
      sources: parsedList.reduce((sum, j) => sum + j.content.sources.length, 0),
      verdicts: VERDICTS.length,
    },
    orders: ORDERS.map((o) => ({
      key: o.key,
      slug: o.slug,
      latin: o.latin,
      numeral: o.numeral,
      tagline: o.tagline,
      blurb: o.blurb,
      summary: o.summary,
      traits: o.traits,
      url: absUrl(`/orders/${o.slug}/`, site),
    })),
    jobs: parsedList,
    appendix: {
      verdicts: VERDICTS,
      vanishing: VANISHING,
      emerging: EMERGING,
      backlog: BACKLOG,
    },
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
