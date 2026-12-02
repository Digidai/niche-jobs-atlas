// 检查构建产物：每一页的标题、摘要、canonical、分享图、结构化数据，站内链接，以及 sitemap、RSS、llms.txt、JSON 数据集这些给机器读的文件。
// 用法：npm run audit（会先构建一次站点）。

import { existsSync } from 'node:fs';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'node-html-parser';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(ROOT, 'dist');
const BASE = '/niche-jobs-atlas';
const SITE_ORIGIN = 'https://digidai.github.io';

const errors = [];
const warnings = [];
const notes = [];
const len = (text) => [...text].length;

async function walkHtml(dir) {
  const out = [];
  for (const name of await readdir(dir)) {
    const full = join(dir, name);
    if ((await stat(full)).isDirectory()) out.push(...(await walkHtml(full)));
    else if (name.endsWith('.html')) out.push(full);
  }
  return out;
}

if (!existsSync(DIST)) {
  console.error('dist/ 不存在，请先运行 npm run build。');
  process.exit(1);
}

const htmlFiles = (await walkHtml(DIST)).sort();
const seenTitles = new Map();
const seenDescs = new Map();
let indexableCount = 0;
let jsonLdCount = 0;

for (const file of htmlFiles) {
  const rel = file.slice(DIST.length);
  const isOgTemplate = rel === '/og/index.html' || rel.startsWith('/og/');
  const is404 = rel === '/404.html';
  const raw = await readFile(file, 'utf8');
  const root = parse(raw);

  // 检查站内链接是否全部可达
  for (const a of root.querySelectorAll('a[href]')) {
    const href = a.getAttribute('href') ?? '';
    if (href.startsWith(`${BASE}/`) || href === BASE) {
      const clean = href.slice(BASE.length).split('#')[0].split('?')[0] || '/';
      const targetFile = clean.endsWith('/') ? join(DIST, clean, 'index.html') : join(DIST, clean);
      if (!existsSync(targetFile)) {
        errors.push(`${rel}：站内死链 ${href}（找不到 ${targetFile.slice(DIST.length)}）`);
      }
    }
  }

  if (isOgTemplate) {
    const robots = root.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '';
    if (!robots.includes('noindex')) errors.push(`${rel}：OG 模板页必须标记 noindex`);
    continue;
  }

  if (is404) {
    const robots = root.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '';
    if (!robots.includes('noindex')) errors.push(`${rel}：404 页必须标记 noindex`);
    continue;
  }

  indexableCount += 1;
  const title = root.querySelector('title')?.text.trim() ?? '';
  const desc = root.querySelector('meta[name="description"]')?.getAttribute('content')?.trim() ?? '';
  const canonical = root.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? '';
  const ogImg = root.querySelector('meta[property="og:image"]')?.getAttribute('content') ?? '';
  const robots = root.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '';
  const h1s = root.querySelectorAll('h1');

  if (!title) errors.push(`${rel}：缺少 <title>`);
  if (seenTitles.has(title)) errors.push(`${rel}：<title> 与 ${seenTitles.get(title)} 重复（${title}）`);
  seenTitles.set(title, rel);

  // 标题和摘要太长会被搜索结果截断，太短又说不清这一页是什么
  if (len(title) > 44) warnings.push(`${rel}：<title> 有 ${len(title)} 字，搜索结果里可能被截断`);
  if (desc && (len(desc) < 50 || len(desc) > 150)) warnings.push(`${rel}：description 有 ${len(desc)} 字，建议 50–150 字`);
  if (!desc) errors.push(`${rel}：缺少 meta description`);
  if (seenDescs.has(desc)) errors.push(`${rel}：description 与 ${seenDescs.get(desc)} 重复`);
  seenDescs.set(desc, rel);

  if (!canonical.startsWith(`${SITE_ORIGIN}${BASE}/`)) errors.push(`${rel}：canonical 异常（${canonical}）`);
  if (robots.includes('noindex')) errors.push(`${rel}：正式页面不应包含 noindex`);
  if (h1s.length !== 1) errors.push(`${rel}：<h1> 数量应为 1，当前为 ${h1s.length}`);

  if (!ogImg.startsWith(`${SITE_ORIGIN}${BASE}/`)) {
    errors.push(`${rel}：og:image 地址异常（${ogImg}）`);
  } else {
    const ogRel = ogImg.slice(`${SITE_ORIGIN}${BASE}`.length);
    if (!existsSync(join(DIST, ogRel))) {
      errors.push(`${rel}：og:image 文件不存在（dist${ogRel}）`);
    }
  }

  const ldScripts = root.querySelectorAll('script[type="application/ld+json"]');
  if (ldScripts.length === 0) {
    errors.push(`${rel}：缺少 JSON-LD 结构化数据`);
  }
  for (const s of ldScripts) {
    try {
      const parsed = JSON.parse(s.text);
      jsonLdCount += 1;
      if (rel.startsWith('/jobs/')) {
        const types = new Set((parsed['@graph'] ?? []).map((n) => n['@type']));
        for (const reqType of ['BreadcrumbList', 'Article', 'Occupation', 'HowTo', 'FAQPage']) {
          if (!types.has(reqType)) errors.push(`${rel}：JSON-LD 缺少 ${reqType}`);
        }
        // 每个条目还应该有一份 Markdown 版本，以及一句话定义
        const slug = rel.split('/')[2];
        if (!existsSync(join(DIST, 'jobs', `${slug}.md`))) errors.push(`${rel}：缺少 Markdown 版本 dist/jobs/${slug}.md`);
        if (!root.querySelector('.entry-def')) warnings.push(`${rel}：条目没有一句话定义（frontmatter 的 definition）`);
      }
    } catch (e) {
      errors.push(`${rel}：JSON-LD 解析失败（${e.message}）`);
    }
  }
}

// 检查机器可读端点
for (const ep of ['robots.txt', 'sitemap.xml', 'rss.xml', 'llms.txt', 'llms-full.txt', 'api/atlas.json']) {
  const full = join(DIST, ep);
  if (!existsSync(full)) {
    errors.push(`缺少构建端点 dist/${ep}`);
    continue;
  }
  const content = await readFile(full, 'utf8');
  if (content.length < 100) errors.push(`dist/${ep} 内容过短（${content.length} 字节）`);
  if (ep === 'api/atlas.json') {
    const data = JSON.parse(content);
    notes.push(`api/atlas.json：${data.counts.jobs} 种职业，${data.counts.lexiconTerms} 条行话，${data.counts.sources} 条来源，${data.counts.verdicts} 条“神仙工作”核查`);
  }
  if (ep === 'sitemap.xml') {
    const urlMatches = content.match(/<loc>/g)?.length ?? 0;
    if (urlMatches !== indexableCount) {
      errors.push(`sitemap.xml 收录 URL 数（${urlMatches}）与可索引 HTML 页数（${indexableCount}）不一致`);
    } else {
      notes.push(`sitemap.xml：${urlMatches} 个网址，和可索引的页面数一致`);
    }
  }
}

notes.push(`可索引页面 ${indexableCount} 页，JSON-LD ${jsonLdCount} 块`);
for (const n of notes) console.log(`✓ ${n}`);
for (const item of warnings) console.log(`提醒  ${item}`);
for (const err of errors) console.error(`✗ ${err}`);

if (errors.length > 0) {
  console.error(`\n检查没有通过：${errors.length} 处错误，${warnings.length} 处提醒。`);
  process.exit(1);
}
console.log(`\n检查通过：0 处错误，${warnings.length} 处提醒。`);
