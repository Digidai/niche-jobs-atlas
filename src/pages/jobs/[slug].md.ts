import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';
import { orderOf } from '../../data/orders';
import { RARITY, SITE, TREND, absUrl, pad } from '../../lib/site';

// 每个条目的 Markdown 版本：/jobs/<短名>.md。
// 给程序和 AI 问答工具读，比解析网页省事；内容和网页是同一份。

export const getStaticPaths: GetStaticPaths = async () => {
  const jobs = await getCollection('jobs');
  return jobs.map((job) => ({ params: { slug: job.id }, props: { job } }));
};

export const GET: APIRoute = ({ props, site }) => {
  const job = props.job as CollectionEntry<'jobs'>;
  const { data } = job;
  const order = orderOf(data.order);
  const updated = data.updated.toISOString().slice(0, 10);

  const lines = [
    `# ${data.name}（${data.en}）`,
    '',
    `> ${data.hook}`,
    '',
    ...(data.definition ? [`${data.name}是${data.definition}。`, ''] : []),
    `- 图鉴编号：No. ${pad(data.no)}，${data.order}（${order.latin}）`,
    ...(data.aka.length ? [`- 别称：${data.aka.join('、')}`] : []),
    `- 工作场所：${data.habitat}`,
    `- 工作时间：${data.active}`,
    `- 常用装备：${data.gear.join('、')}`,
    `- 最怕什么：${data.nemesis}`,
    `- 从业规模：${data.population}`,
    `- 稀有度：${RARITY[data.rarity].label}（${RARITY[data.rarity].range}）`,
    `- 人数趋势：${TREND[data.trend].label}。${data.trendNote}`,
    `- 分类地位：${data.status}`,
    ...(data.salary ? [`- 收入参考：${data.salary}`] : []),
    `- 最后核对：${updated}`,
    `- 网页版：${absUrl(`/jobs/${job.id}/`, site)}`,
    '',
    (job.body ?? '').trim(),
    '',
  ];

  if (data.faq.length > 0) {
    lines.push('## 常见追问', '');
    for (const item of data.faq) lines.push(`**${item.q}**`, '', item.a, '');
  }

  lines.push(
    '---',
    '',
    `出自《${SITE.title}》，文字以 CC BY 4.0 发布。引用请注明出处并附上链接：${absUrl(`/jobs/${job.id}/`, site)}`,
    '',
  );

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
