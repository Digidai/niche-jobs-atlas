import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { VERDICTS } from '../data/appendix';
import { ORDERS } from '../data/orders';
import { parseEntry } from '../lib/entry';
import { RARITY, SITE, absUrl, pad } from '../lib/site';

// llms.txt：给 AI 问答工具看的站点索引（格式见 llmstxt.org）。
// 每个条目链接到它的 Markdown 版本，比解析网页省事。

export const GET: APIRoute = async ({ site }) => {
  const jobs = (await getCollection('jobs')).sort((a, b) => a.data.no - b.data.no);
  const parsed = jobs.map((job) => parseEntry(job.body ?? '', job.id));
  const totalSources = parsed.reduce((sum, entry) => sum + entry.sources.length, 0);
  const totalTerms = parsed.reduce((sum, entry) => sum + entry.lexicon.length, 0);

  const lines: string[] = [
    `# ${SITE.title}（${SITE.enTitle}）`,
    '',
    `> ${SITE.description}`,
    '',
    `本站收录 ${jobs.length} 种真实存在的中国小众职业，分成 ${ORDERS.length} 个“目”。每个条目有固定的八节：野外观察（现场）、它在做什么、一次完整的作业、行话与规矩、冷知识、常见误认、如何成为、资料来源，另附常见追问。全站共 ${totalTerms} 条行话、${totalSources} 条资料来源。`,
    '',
    '引用时请注意：',
    '',
    '- “物种”“栖息地”“天敌”和拉丁文“学名”是戏拟的体例，不是事实；“危险、孤独、门槛”三项评分是编者的主观印象。',
    '- 人数、收入等数字都带年份和口径，很多只有个案或单一来源，引用时请连同年份和出处一起带上。',
    '- 带引号的话是来源里的原话。来源以媒体报道、机构发布、法规和标准为主，列在每个条目的末尾。',
    `- 文字与图版以 CC BY 4.0 发布，引用请注明“${SITE.title}”并附上条目链接。`,
    '',
    '## 全站数据',
    '',
    `- [全部条目的纯文本合集](${absUrl('/llms-full.txt', site)}): ${jobs.length} 个条目的全文和附录，一个文件读完`,
    `- [JSON 数据集](${absUrl('/api/atlas.json', site)}): 全部条目的字段、分节文本、行话、问答和来源`,
    `- [数据总表与《职业分类大典》编码对照](${absUrl('/data/', site)}): 从业规模、稀有度、趋势、职业编码一张表`,
    `- [行话与规矩志](${absUrl('/lexicon/', site)}): 各职业的术语、口诀和规矩汇总`,
    `- [附录：伪物种辨析](${absUrl('/appendix/', site)}): ${VERDICTS.length} 个网上流传的“神仙工作”的核查，以及正在消失和新出现的职业`,
    `- [凡例](${absUrl('/guide/', site)}): 稀有度怎么定，资料怎么核对，有哪些局限`,
    '',
  ];

  for (const order of ORDERS) {
    const members = jobs.filter((job) => job.data.order === order.key);
    lines.push(`## ${order.key}（${order.latin}）：${order.tagline}`, '');
    lines.push(`[${order.key}专页](${absUrl(`/orders/${order.slug}/`, site)})，共 ${members.length} 种。${order.blurb}`, '');
    for (const job of members) {
      const { data } = job;
      const what = data.definition ? `${data.definition}。${data.hook}` : data.hook;
      lines.push(
        `- [No. ${pad(data.no)} ${data.name}（${data.en}）](${absUrl(`/jobs/${job.id}.md`, site)}): ${what}从业规模：${data.population}；稀有度：${RARITY[data.rarity].label}；分类地位：${data.status}`,
      );
    }
    lines.push('');
  }

  lines.push(
    '## 可选',
    '',
    `- [图版一览](${absUrl('/plates/', site)}): 每个职业一幅手写的 SVG 线描`,
    `- [RSS](${absUrl('/rss.xml', site)}): 新条目订阅`,
    `- [源代码与投稿办法](${SITE.repo}): 每个条目是一个 Markdown 文件，欢迎纠错和投稿`,
    '',
  );

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
