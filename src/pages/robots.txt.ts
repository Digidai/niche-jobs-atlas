import type { APIRoute } from 'astro';
import { absUrl } from '../lib/site';

export const GET: APIRoute = ({ site }) => {
  const sitemap = absUrl('/sitemap.xml', site);

  const bots = [
    '*',
    'Googlebot',
    'Bingbot',
    'Baiduspider',
    'Sogou web spider',
    'YisouSpider',
    'Bytespider',
    'OAI-SearchBot',
    'GPTBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-Web',
    'PerplexityBot',
    'Google-Extended',
    'Applebot-Extended',
    'DuckAssistBot',
  ];

  const rules = bots
    .map((bot) => `User-agent: ${bot}\nAllow: /`)
    .join('\n\n');

  // 注意：爬虫只认域名根目录下的 robots.txt。站点部署在子路径（如 GitHub Pages 的项目页）时，
  // 这个文件只是一份声明，要让它生效，得把内容并进根站点的 robots.txt，或者绑定独立域名。
  const body = `# 小众职业图鉴 (Niche Jobs Atlas)，文字与图版以 CC BY 4.0 发布
# 欢迎搜索引擎和 AI 问答工具抓取、引用，请保留出处链接
# LLMs 索引：${absUrl('/llms.txt', site)}
# LLMs 全文：${absUrl('/llms-full.txt', site)}
# 开放数据：${absUrl('/api/atlas.json', site)}

${rules}

Sitemap: ${sitemap}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
