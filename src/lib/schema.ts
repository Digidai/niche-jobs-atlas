import type { CollectionEntry } from 'astro:content';
import type { Order } from '../data/orders';
import { orderOf } from '../data/orders';
import type { Verdict } from '../data/appendix';
import type { ParsedEntry } from './entry';
import { RARITY, SITE, absUrl, pad } from './site';

export function publisherNode(site?: URL | string) {
  const home = absUrl('/', site);
  return {
    '@type': 'Organization',
    '@id': `${home}#publisher`,
    name: SITE.title,
    alternateName: SITE.enTitle,
    url: home,
    logo: {
      '@type': 'ImageObject',
      url: absUrl('/favicon.svg', site),
    },
    sameAs: [SITE.repo],
    publishingPrinciples: absUrl('/guide/#sources', site),
  };
}

export function websiteNode(site?: URL | string) {
  const home = absUrl('/', site);
  return {
    '@type': 'WebSite',
    '@id': `${home}#website`,
    name: SITE.title,
    alternateName: SITE.enTitle,
    description: SITE.description,
    url: home,
    inLanguage: 'zh-CN',
    license: 'https://creativecommons.org/licenses/by/4.0/',
    publisher: { '@id': `${home}#publisher` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${home}?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbNode(items: { name: string; path: string }[], site?: URL | string) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absUrl(item.path, site),
    })),
  };
}

export function buildHomeSchema(jobs: CollectionEntry<'jobs'>[], site?: URL | string) {
  const home = absUrl('/', site);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      publisherNode(site),
      websiteNode(site),
      {
        '@type': 'CollectionPage',
        '@id': `${home}#collection`,
        name: `${SITE.title}：${SITE.subtitle}`,
        description: SITE.description,
        url: home,
        inLanguage: 'zh-CN',
        isPartOf: { '@id': `${home}#website` },
        about: { '@id': `${home}#dataset` },
        mainEntity: { '@id': `${home}#itemlist` },
      },
      {
        '@type': 'Dataset',
        '@id': `${home}#dataset`,
        name: `${SITE.title}数据集：中国的小众与冷门职业`,
        description: SITE.description,
        url: absUrl('/data/', site),
        inLanguage: 'zh-CN',
        license: 'https://creativecommons.org/licenses/by/4.0/',
        creator: { '@id': `${home}#publisher` },
        dateModified: SITE.updated,
        keywords: ['小众职业', '冷门职业', '新职业', '职业分类大典', '职业图鉴', '行业行话'],
        distribution: [
          {
            '@type': 'DataDownload',
            encodingFormat: 'application/json',
            contentUrl: absUrl('/api/atlas.json', site),
          },
          {
            '@type': 'DataDownload',
            encodingFormat: 'text/plain',
            contentUrl: absUrl('/llms-full.txt', site),
          },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${home}#itemlist`,
        name: `${SITE.title}收录职业名录`,
        numberOfItems: jobs.length,
        itemListElement: jobs.map((job, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: absUrl(`/jobs/${job.id}/`, site),
          name: `No. ${pad(job.data.no)} ${job.data.name}（${job.data.en}）`,
          description: job.data.hook,
        })),
      },
    ],
  };
}

export function buildOrderSchema(order: Order, jobs: CollectionEntry<'jobs'>[], site?: URL | string) {
  const home = absUrl('/', site);
  const pageUrl = absUrl(`/orders/${order.slug}/`, site);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      publisherNode(site),
      websiteNode(site),
      breadcrumbNode(
        [
          { name: SITE.title, path: '/' },
          { name: `${order.key}（${order.latin}）`, path: `/orders/${order.slug}/` },
        ],
        site,
      ),
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#collection`,
        name: `${order.key}（${order.latin}）：${order.tagline} · ${SITE.title}`,
        description: order.summary,
        url: pageUrl,
        inLanguage: 'zh-CN',
        isPartOf: { '@id': `${home}#website` },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: jobs.length,
          itemListElement: jobs.map((job, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            url: absUrl(`/jobs/${job.id}/`, site),
            name: `No. ${pad(job.data.no)} ${job.data.name}（${job.data.en}）`,
            description: job.data.hook,
          })),
        },
      },
    ],
  };
}

export function buildJobSchema(job: CollectionEntry<'jobs'>, entry: ParsedEntry, site?: URL | string) {
  const { data } = job;
  const order = orderOf(data.order);
  const home = absUrl('/', site);
  const pageUrl = absUrl(`/jobs/${job.id}/`, site);
  const updated = data.updated.toISOString().slice(0, 10);
  // 第一辑的 30 个条目首发于 2026-11-24，之后新增的条目以首次核对日期为准
  const published = data.no <= 30 ? '2026-11-24' : updated;
  const allKeywords = [...new Set([data.name, ...data.aka, data.en, data.order, ...data.keywords])];

  const qaItems = [
    ...data.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
    ...entry.myths.map((m) => ({
      '@type': 'Question',
      name: `关于${data.name}，“${m.mythText.replace(/[。！？]$/, '')}”的说法是真的吗？`,
      acceptedAnswer: {
        '@type': 'Answer',
        text: m.factText,
      },
    })),
  ];

  const graph: Record<string, unknown>[] = [
    publisherNode(site),
    websiteNode(site),
    breadcrumbNode(
      [
        { name: SITE.title, path: '/' },
        { name: order.key, path: `/orders/${order.slug}/` },
        { name: `No. ${pad(data.no)} ${data.name}`, path: `/jobs/${job.id}/` },
      ],
      site,
    ),
    {
      '@type': 'Article',
      '@id': `${pageUrl}#article`,
      headline: `${data.name}是做什么的？工作内容、收入与入行门槛`,
      alternativeHeadline: data.hook,
      description: data.definition ? `${data.name}是${data.definition}。${data.hook}` : data.hook,
      url: pageUrl,
      mainEntityOfPage: pageUrl,
      image: absUrl(`/og/${job.id}.jpg`, site),
      inLanguage: 'zh-CN',
      datePublished: published,
      dateModified: updated,
      articleSection: data.order,
      keywords: allKeywords.join(', '),
      license: 'https://creativecommons.org/licenses/by/4.0/',
      author: { '@id': `${home}#publisher` },
      publisher: { '@id': `${home}#publisher` },
      isPartOf: { '@id': `${absUrl(`/orders/${order.slug}/`, site)}#collection` },
      about: { '@id': `${pageUrl}#occupation` },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.entry-def', '.entry-hook', '.sec-what'],
      },
      citation: entry.sources.map((src) => ({
        '@type': 'CreativeWork',
        name: src.title,
        url: src.url,
        ...(src.meta ? { publisher: { '@type': 'Organization', name: src.meta } } : {}),
      })),
    },
    {
      '@type': 'Occupation',
      '@id': `${pageUrl}#occupation`,
      name: data.name,
      alternateName: [data.en, ...data.aka],
      description: data.definition ? `${data.name}是${data.definition}。${entry.whatText}` : entry.whatText,
      occupationalCategory: data.status,
      qualifications: entry.pathText,
      occupationLocation: { '@type': 'Country', name: '中国' },
      additionalProperty: [
        { '@type': 'PropertyValue', name: '图鉴编号', value: `No. ${pad(data.no)}` },
        { '@type': 'PropertyValue', name: '所属分目', value: `${data.order}（${order.latin}）` },
        { '@type': 'PropertyValue', name: '工作场所', value: data.habitat },
        { '@type': 'PropertyValue', name: '工作时间', value: data.active },
        { '@type': 'PropertyValue', name: '常用装备', value: data.gear.join('、') },
        { '@type': 'PropertyValue', name: '从业规模', value: data.population },
        { '@type': 'PropertyValue', name: '稀有度', value: `${RARITY[data.rarity].label}（${RARITY[data.rarity].range}）` },
        { '@type': 'PropertyValue', name: '从业人数趋势', value: data.trendNote },
        ...(data.salary ? [{ '@type': 'PropertyValue', name: '收入参考', value: data.salary }] : []),
      ],
    },
    {
      '@type': 'HowTo',
      '@id': `${pageUrl}#howto`,
      name: `${data.name}的一次完整作业`,
      description: `${data.name}完成一次典型工作的 ${entry.steps.length} 个步骤。`,
      tool: data.gear.map((g) => ({ '@type': 'HowToTool', name: g })),
      step: entry.steps.map((step, idx) => ({
        '@type': 'HowToStep',
        position: idx + 1,
        name: step.title,
        text: step.text,
      })),
    },
  ];

  if (qaItems.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: qaItems,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function buildDataSchema(jobCount: number, sourceCount: number, site?: URL | string) {
  const home = absUrl('/', site);
  const pageUrl = absUrl('/data/', site);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      publisherNode(site),
      websiteNode(site),
      breadcrumbNode(
        [
          { name: SITE.title, path: '/' },
          { name: '全景数据与职业分类对照', path: '/data/' },
        ],
        site,
      ),
      {
        '@type': 'Dataset',
        '@id': `${pageUrl}#dataset`,
        name: `${SITE.title}：${jobCount} 种小众职业的数据总表与《职业分类大典》编码对照`,
        description: `${jobCount} 种冷门职业的从业人数、稀有度、人数趋势、《中华人民共和国职业分类大典》编码和 ${sourceCount} 条资料来源。`,
        url: pageUrl,
        inLanguage: 'zh-CN',
        license: 'https://creativecommons.org/licenses/by/4.0/',
        creator: { '@id': `${home}#publisher` },
        dateModified: SITE.updated,
        distribution: [
          {
            '@type': 'DataDownload',
            encodingFormat: 'application/json',
            contentUrl: absUrl('/api/atlas.json', site),
          },
          {
            '@type': 'DataDownload',
            encodingFormat: 'text/plain',
            contentUrl: absUrl('/llms-full.txt', site),
          },
        ],
      },
    ],
  };
}

export function buildLexiconSchema(
  terms: { term: string; text: string; jobId: string; jobName: string }[],
  site?: URL | string,
) {
  const pageUrl = absUrl('/lexicon/', site);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      publisherNode(site),
      websiteNode(site),
      breadcrumbNode(
        [
          { name: SITE.title, path: '/' },
          { name: '行话与规矩词典', path: '/lexicon/' },
        ],
        site,
      ),
      {
        '@type': 'DefinedTermSet',
        '@id': `${pageUrl}#termset`,
        name: `${SITE.title}：行话与规矩志`,
        description: `小众职业里的行话、术语、口诀和规矩，共 ${terms.length} 条，每条都对应一个职业条目。`,
        url: pageUrl,
        inLanguage: 'zh-CN',
        hasDefinedTerm: terms.map((t) => ({
          '@type': 'DefinedTerm',
          name: t.term,
          description: `（${t.jobName}）${t.text}`,
          inDefinedTermSet: pageUrl,
          url: `${absUrl(`/jobs/${t.jobId}/`, site)}#sec-lexicon`,
        })),
      },
    ],
  };
}

export function buildAppendixSchema(verdicts: Verdict[], site?: URL | string) {
  const home = absUrl('/', site);
  const pageUrl = absUrl('/appendix/', site);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      publisherNode(site),
      websiteNode(site),
      breadcrumbNode(
        [
          { name: SITE.title, path: '/' },
          { name: '附录：伪物种辨析、灭绝名录与待收录名单', path: '/appendix/' },
        ],
        site,
      ),
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#collection`,
        name: `附录：“神仙工作”核查、消失与新出现的职业 · ${SITE.title}`,
        url: pageUrl,
        inLanguage: 'zh-CN',
        isPartOf: { '@id': `${home}#website` },
        mainEntity: {
          '@type': 'ItemList',
          name: '伪物种辨析：网上流传的“神仙工作”核查',
          numberOfItems: verdicts.length,
          itemListElement: verdicts.map((v, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            item: {
              '@type': 'ClaimReview',
              url: `${pageUrl}#pseudo`,
              claimReviewed: `“${v.name.replace(/[“”]/g, '')}”是一份轻松高薪的工作`,
              author: { '@id': `${home}#publisher` },
              reviewRating: {
                '@type': 'Rating',
                alternateName: v.stamp,
              },
              reviewBody: v.text,
            },
          })),
        },
      },
    ],
  };
}
