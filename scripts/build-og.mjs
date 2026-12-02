// 给首页和每个条目生成 1200×630 的社交分享图（public/og.jpg 和 public/og/<短名>.jpg），
// 顺带刷新 README 用的两张截图（docs/screenshot-home.png、docs/screenshot-entry.png）。
// 做法：用无头浏览器给 dist/ 里的分享图版面（/og/ 和 /og/<短名>/）截图，再压成 JPEG，免得仓库里堆几十张大 PNG。
// 用法：npm run og（会先构建一次站点）。跑完再 npm run build 一次，新图才会进 dist/。

import { createServer } from 'node:http';
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, rm, stat } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import sharp from 'sharp';

const execFileAsync = promisify(execFile);
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(ROOT, 'dist');
const PUBLIC_OG = join(ROOT, 'public', 'og');
const BASE_PREFIX = '/niche-jobs-atlas';

const CHROME_CANDIDATES = [
  process.env.CHROME_BIN,
  join(
    process.env.HOME ?? '',
    'Library/Caches/ms-playwright/chromium_headless_shell-1234/chrome-headless-shell-mac-arm64/chrome-headless-shell',
  ),
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);

const CHROME = CHROME_CANDIDATES.find((p) => existsSync(p));
if (!CHROME) {
  console.error('未找到 Headless Chromium 或 Chrome，无法生成 OG 截图。');
  process.exit(1);
}

if (!existsSync(DIST)) {
  console.error('未找到 dist/，请先执行 npm run build。');
  process.exit(1);
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

const server = createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url ?? '/', 'http://127.0.0.1');
    let rel = decodeURIComponent(reqUrl.pathname);
    if (rel.startsWith(BASE_PREFIX)) rel = rel.slice(BASE_PREFIX.length) || '/';
    let filePath = join(DIST, rel);
    if (existsSync(filePath) && (await stat(filePath)).isDirectory()) {
      filePath = join(filePath, 'index.html');
    }
    if (!existsSync(filePath)) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const buf = await readFile(filePath);
    res.writeHead(200, { 'Content-Type': MIME[extname(filePath)] ?? 'application/octet-stream' });
    res.end(buf);
  } catch (err) {
    res.writeHead(500);
    res.end(String(err));
  }
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const address = server.address();
const port = typeof address === 'object' && address ? address.port : 4321;
const origin = `http://127.0.0.1:${port}${BASE_PREFIX}`;

await mkdir(PUBLIC_OG, { recursive: true });

async function shot(pageUrl, outPath, width, height) {
  await execFileAsync(CHROME, [
    '--headless',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-sandbox',
    '--force-device-scale-factor=1',
    '--virtual-time-budget=4000',
    `--window-size=${width},${height}`,
    `--screenshot=${outPath}`,
    pageUrl,
  ]);
}

// 分享图：先截成 PNG，再压成 JPEG
async function card(pageUrl, outPath) {
  const tmp = `${outPath}.tmp.png`;
  await shot(pageUrl, tmp, 1200, 630);
  await sharp(tmp).jpeg({ quality: 86, mozjpeg: true }).toFile(outPath);
  await rm(tmp);
}

try {
  // 1. 全站通用 OG 图
  await card(`${origin}/og/`, join(ROOT, 'public', 'og.jpg'));
  console.log('  已生成 public/og.jpg');

  // 2. 每个职业独立 OG 图
  const ogDir = join(DIST, 'og');
  const slugs = (await readdir(ogDir, { withFileTypes: true }))
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  const CONCURRENCY = 6;
  for (let i = 0; i < slugs.length; i += CONCURRENCY) {
    const batch = slugs.slice(i, i + CONCURRENCY);
    await Promise.all(
      batch.map((slug) => card(`${origin}/og/${slug}/`, join(PUBLIC_OG, `${slug}.jpg`))),
    );
  }
  console.log(`  已生成 ${slugs.length} 张条目分享图（public/og/*.jpg）`);

  // 3. README 截图
  await shot(`${origin}/`, join(ROOT, 'docs', 'screenshot-home.png'), 1440, 960);
  await shot(`${origin}/jobs/lighthouse-keeper/`, join(ROOT, 'docs', 'screenshot-entry.png'), 1440, 1060);
  console.log('  已更新 docs/screenshot-home.png 与 docs/screenshot-entry.png');
} finally {
  server.close();
}
