// 单个条目的格式校验：frontmatter 字段、正文小节、篇幅。不依赖整站构建，可以并行跑。
// 用法：node scripts/validate-entry.mjs                 校验全部条目
//       node scripts/validate-entry.mjs 031-xxx.md ...  只校验指定的条目（文件名或路径）

import { readFile, readdir } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';
import { parseEntry } from '../src/lib/entry.ts';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIR = join(ROOT, 'src', 'content', 'jobs');
const ORDERS = ['感官目', '极境目', '守望目', '生灵目', '造梦目', '时光目'];

const args = process.argv.slice(2);
const files = (args.length ? args.map((arg) => basename(arg)) : (await readdir(DIR)).filter((name) => name.endsWith('.md'))).sort();

const len = (text) => [...String(text)].length;
const isScore = (value) => Number.isInteger(value) && value >= 1 && value <= 5;
let failed = 0;

for (const file of files) {
  const errors = [];
  const notes = [];
  let raw;
  try {
    raw = await readFile(join(DIR, file), 'utf8');
  } catch {
    console.log(`✗ ${file}\n    找不到文件`);
    failed += 1;
    continue;
  }
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    console.log(`✗ ${file}\n    缺少 frontmatter`);
    failed += 1;
    continue;
  }

  let data = {};
  try {
    data = parseYaml(match[1]) ?? {};
  } catch (error) {
    errors.push(`frontmatter 不是合法的 YAML：${error.message.split('\n')[0]}`);
  }

  const text = (key, max) => {
    const value = data[key];
    if (typeof value !== 'string' || !value.trim()) errors.push(`${key} 必填，且要是一段文字`);
    else if (max && len(value) > max) errors.push(`${key} 超过 ${max} 字（当前 ${len(value)} 字）`);
  };
  const list = (key, min, max) => {
    const value = data[key];
    if (!Array.isArray(value) || value.some((item) => typeof item !== 'string')) errors.push(`${key} 要写成 [甲, 乙] 这样的列表`);
    else if (value.length < min || value.length > max) errors.push(`${key} 要有 ${min}–${max} 项（当前 ${value.length} 项）`);
  };

  if (!Number.isInteger(data.no) || data.no !== Number(file.slice(0, 3))) errors.push('no 要和文件名里的编号一致');
  for (const key of ['name', 'en', 'latin', 'habitat', 'active', 'nemesis', 'population', 'trendNote', 'status', 'salary']) text(key);
  text('hook', 40);
  if (!Array.isArray(data.aka)) errors.push('aka 要写成列表，没有就写 []');
  list('gear', 2, 6);
  list('keywords', 4, 10);
  list('related', 3, 3);
  if (!ORDERS.includes(data.order)) errors.push(`order 只能是：${ORDERS.join('、')}`);
  if (!isScore(data.rarity)) errors.push('rarity 要是 1–5 的整数');
  if (!['up', 'flat', 'down'].includes(data.trend)) errors.push('trend 只能是 up、flat、down');
  if (!data.stats || !['risk', 'solitude', 'barrier'].every((key) => isScore(data.stats[key]))) errors.push('stats 要有 risk、solitude、barrier 三项，各 1–5');
  if (!(data.updated instanceof Date) && !/^\d{4}-\d{2}-\d{2}$/.test(String(data.updated))) errors.push('updated 要写成 2026-12-02 这样的日期');
  if (typeof data.latin === 'string' && !/^Homo [a-z]+( [a-z]+)?$/.test(data.latin)) notes.push('latin 一般写成 “Homo xxx”（小写拉丁词）');

  if (!Array.isArray(data.faq) || data.faq.length < 3 || data.faq.length > 5) errors.push('faq 要有 3–5 组问答');
  else {
    data.faq.forEach((item, index) => {
      if (typeof item?.q !== 'string' || typeof item?.a !== 'string') errors.push(`faq 第 ${index + 1} 组要有 q 和 a`);
      else {
        if (!/[？?]$/.test(item.q.trim())) notes.push(`faq 第 ${index + 1} 组的问题最好以问号结尾`);
        if (len(item.a) < 40 || len(item.a) > 180) notes.push(`faq 第 ${index + 1} 组的回答建议 40–180 字（当前 ${len(item.a)} 字）`);
      }
    });
  }

  try {
    const entry = parseEntry(match[2], file);
    const sceneLen = len(entry.sceneText.replace(/\s/g, ''));
    if (sceneLen < 170 || sceneLen > 380) notes.push(`“野外观察”建议 180–320 字（当前 ${sceneLen} 字）`);
    if (entry.steps.length < 4 || entry.steps.length > 6) notes.push(`“一次完整的作业”建议 4–6 步（当前 ${entry.steps.length} 步）`);
    if (entry.lexicon.length < 3 || entry.lexicon.length > 5) errors.push(`“行话与规矩”要有 3–5 条（当前 ${entry.lexicon.length} 条）`);
    if (entry.facts.length < 4 || entry.facts.length > 6) notes.push(`“冷知识”建议 4–6 条（当前 ${entry.facts.length} 条）`);
    if (entry.myths.length < 2 || entry.myths.length > 3) notes.push(`“常见误认”建议 2–3 组（当前 ${entry.myths.length} 组）`);
    if (entry.sources.length < 6) notes.push(`“资料来源”只有 ${entry.sources.length} 条，建议把用到的来源都列上`);
    for (const source of entry.sources) {
      if (!/^https?:\/\/\S+$/.test(source.url)) errors.push(`来源网址不合法：${source.url}`);
      if (!source.meta) notes.push(`来源缺少“· 机构，日期”：${source.title.slice(0, 20)}`);
    }
  } catch (error) {
    errors.push(error.message);
  }

  if (errors.length) failed += 1;
  console.log(`${errors.length ? '✗' : '✓'} ${file}`);
  for (const item of errors) console.log(`    错误　${item}`);
  for (const item of notes) console.log(`    提醒　${item}`);
}

console.log(`\n校验了 ${files.length} 个条目，${failed} 个有错误。`);
process.exit(failed ? 1 : 0);
