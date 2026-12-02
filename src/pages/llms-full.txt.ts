import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { BACKLOG, EMERGING, VANISHING, VERDICTS } from '../data/appendix';
import { ORDERS } from '../data/orders';
import { parseEntry } from '../lib/entry';
import { RARITY, SITE, TREND, absUrl, pad } from '../lib/site';

export const GET: APIRoute = async ({ site }) => {
  const jobs = (await getCollection('jobs')).sort((a, b) => a.data.no - b.data.no);

  const out: string[] = [
    `# ${SITE.title}（${SITE.enTitle}）：全部条目的纯文本合集`,
    '',
    `- 主页：${absUrl('/', site)}`,
    `- 版本：${SITE.edition}（核对更新至 ${SITE.updated}）`,
    `- 许可协议：CC BY 4.0（引用请注明“${SITE.title}”并保留对应条目链接）`,
    `- 代码仓库：${SITE.repo}`,
    `- 资料口径：来源以媒体报道、机构发布、法规和标准为主，列在每个条目末尾；数字带年份和口径；带引号的话是来源里的原话；查不到的写“无统计”。`,
    `- 体例说明：“物种”“栖息地”“天敌”和拉丁文“学名”是戏拟的，不是事实；“危险、孤独、门槛”评分是编者的主观印象。`,
    '',
    '---',
    '',
    '## 目录概览',
    '',
    ...ORDERS.map((o) => {
      const members = jobs.filter((j) => j.data.order === o.key);
      return `- **${o.key} (${o.latin})**：${members.map((m) => `No.${pad(m.data.no)} ${m.data.name}`).join('、')}`;
    }),
    '',
    '---',
    '',
  ];

  for (const job of jobs) {
    const { data } = job;
    const entry = parseEntry(job.body ?? '', job.id);
    const link = absUrl(`/jobs/${job.id}/`, site);
    const updated = data.updated.toISOString().slice(0, 10);

    out.push(
      `## No. ${pad(data.no)} ${data.name} (${data.en})`,
      '',
      `- 链接：${link}`,
      `- 所属分目：${data.order}`,
      `- 戏拟学名（玩笑）：${data.latin}`,
      ...(data.definition ? [`- 一句话定义：${data.name}是${data.definition}。`] : []),
      ...(data.aka.length ? [`- 俗名别称：${data.aka.join('、')}`] : []),
      `- 一句话：${data.hook}`,
      `- 工作场所：${data.habitat}`,
      `- 工作时间：${data.active}`,
      `- 常用装备：${data.gear.join('、')}`,
      `- 最怕什么：${data.nemesis}`,
      `- 从业规模：${data.population}`,
      `- 稀有度：${RARITY[data.rarity].label}（${RARITY[data.rarity].range}）`,
      `- 人数趋势：${TREND[data.trend].label}（${data.trendNote}）`,
      `- 分类地位：${data.status}`,
      ...(data.salary ? [`- 收入参考：${data.salary}`] : []),
      `- 核对日期：${updated}`,
      '',
      '### 野外观察',
      entry.sceneText,
      '',
      '### 它在做什么',
      entry.whatText,
      '',
      '### 一次完整的作业',
      ...entry.steps.map((s, i) => `${i + 1}. **${s.title}**：${s.text}`),
      '',
    );

    if (entry.lexicon.length > 0) {
      out.push('### 行话与规矩', ...entry.lexicon.map((l) => `- **${l.term}**：${l.text}`), '');
    }

    out.push(
      '### 冷知识',
      ...entry.factsText.map((f) => `- ${f}`),
      '',
      '### 常见误认',
      ...entry.myths.map((m) => `- 误认：${m.mythText}｜实际：${m.factText}`),
      '',
      '### 如何成为',
      entry.pathText,
      '',
    );

    if (data.faq.length > 0) {
      out.push('### 常见追问', ...data.faq.map((f) => `- **问：${f.q}**\n  答：${f.a}`), '');
    }

    out.push(
      '### 资料来源',
      ...entry.sources.map((s) => `- ${s.title}${s.meta ? `（${s.meta}）` : ''}：${s.url}`),
      '',
      '---',
      '',
    );
  }

  out.push('## 附录一：伪物种辨析（网上流传的“神仙工作”核查）', '');
  for (const v of VERDICTS) {
    out.push(
      `### ${v.name} [${v.stamp}]`,
      v.text,
      `来源：${v.refs.map((r) => `${r.title} (${r.url})`).join('；')}`,
      '',
    );
  }

  out.push('## 附录二：正在消失与新认定的职业', '', '### 正在消失');
  for (const item of VANISHING) {
    out.push(`- **${item.name}**：${item.text}`);
  }
  out.push('', '### 近年新认定的职业和工种');
  for (const item of EMERGING) {
    out.push(`- **${item.name}**：${item.text}`);
  }

  out.push('', '## 附录三：待收录名单', '');
  for (const item of BACKLOG) {
    out.push(`- **${item.name}**：${item.hook}（线索：${item.ref.title} ${item.ref.url}）`);
  }

  return new Response(out.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
