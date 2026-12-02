export const SITE = {
  title: '小众职业图鉴',
  enTitle: 'Niche Jobs Atlas',
  subtitle: '把冷门职业当成稀有物种来观察',
  description:
    '把冷门职业当成稀有物种来观察的中文图鉴：嗅辨员、听漏工、饱和潜水员、守时人、拟音师、深海潜航员、文物钟表修复师……每个职业一幅图版、一张标本签和一段现场笔记，写清它做什么、怎么做、挣多少、怎么入行，每条事实都注明来源。',
  repo: 'https://github.com/Digidai/niche-jobs-atlas',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/deed.zh-hans',
  edition: '第一辑·增订本',
  updated: '2026-12-02',
};

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** 拼出带部署前缀的站内相对地址。 */
export const url = (path = '/'): string => `${BASE}${path.startsWith('/') ? path : `/${path}`}`;

/** 拼出带域名与部署前缀的完整绝对地址（用于 Canonical、JSON-LD、Sitemap、RSS、LLMs）。 */
export const absUrl = (path = '/', site?: URL | string): string => {
  const origin = site ? String(site).replace(/\/$/, '') : 'https://digidai.github.io';
  return new URL(url(path), `${origin}/`).href;
};

export const pad = (no: number): string => String(no).padStart(3, '0');

/** 稀有度：按全国从业人数的量级估计。 */
export const RARITY: Record<number, { label: string; range: string }> = {
  5: { label: '极罕见', range: '不足 100 人' },
  4: { label: '罕见', range: '100–1000 人' },
  3: { label: '稀有', range: '1000–1 万人' },
  2: { label: '少见', range: '1 万–10 万人' },
  1: { label: '隐秘常见', range: '10 万人以上' },
};

export const TREND: Record<'up' | 'flat' | 'down', { label: string; glyph: string }> = {
  up: { label: '种群增长', glyph: '↗' },
  flat: { label: '大体稳定', glyph: '→' },
  down: { label: '正在减少', glyph: '↘' },
};

export const STAT_LABELS = { risk: '危险', solitude: '孤独', barrier: '门槛' } as const;
