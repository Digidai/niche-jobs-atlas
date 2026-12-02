# 给 AI 协作者的说明

这是《小众职业图鉴》：一个 Astro 静态站点，把冷门职业当成稀有物种来写。动手之前先读 [README.md](README.md) 和 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 开发

需要 Node.js 22.23 以上（建议 24）。启动开发服务器请用后台模式：

```
astro dev --background
```

用 `astro dev stop`、`astro dev status`、`astro dev logs` 管理它。站点部署在子路径下，本地地址是 `http://localhost:4321/niche-jobs-atlas/`。

改完之后依次跑：

```
npm run check   # 条目的编号、字段、小节、排版、腔调，以及图版是否只含 ASCII
npm run build   # 构建到 dist/
npm run index   # 条目有增删改名时，更新 README 的收录目录
npm run fonts   # 条目有增改时，重新裁剪中文字体子集
npm run og      # 重新生成首页和每个条目的社交分享图（public/og.jpg、public/og/*.jpg）
npm run audit   # 检查 dist/：标题、摘要、结构化数据、站内链接、sitemap、llms.txt 等

npm run release # 上面几步按顺序全跑一遍，发布之前用
```

只想检查一两个条目的格式，不用整站构建：

```
node scripts/validate-entry.mjs 031-archaeological-prober.md
```

## 这个项目的规矩

- **事实第一**。条目里的每一条事实都要有你实际打开读过的来源；引语必须是来源里的原话；数字带年份和口径；查不到就写“查不到”。不要凭记忆补细节，不要虚构现场里的人物、对话和情节。
- **条目格式是固定的**。`src/content/jobs/NNN-slug.md`，frontmatter 字段见 `src/content.config.ts`，正文八个二级标题的名字和顺序见 `src/lib/entry.ts`，写法见 [CONTRIBUTING.md](CONTRIBUTING.md)。站内链接一律经过 `src/lib/site.ts` 里的 `url()`，因为站点有部署前缀。
- **文风**。写具体的名词、数字和动作；不用“不是……而是……”“不仅……更……”“真正”“其实”；不写宣传腔；不拿从业者开玩笑，写与死亡有关的职业时收起玩笑。中文和英文、数字之间留空格，引语保持原样。
- **图版**。`src/plates/NNN.svg`，画布 400×300，只用 `currentColor`、`var(--accent)`、`var(--tint)`、`var(--plate-fill)`。**SVG 文件里只写 ASCII 字符**（有的编辑工具会把 .svg 里的中文写坏），中文说明放在 `src/data/plates.ts`。动效用 `src/styles/global.css` 里现成的 `a-*` class。
- **给机器读的文件**。`src/pages/` 下的 `llms.txt.ts`、`llms-full.txt.ts`、`api/atlas.json.ts`、`jobs/[slug].md.ts`、`sitemap.xml.ts`、`rss.xml.ts` 和 `src/lib/schema.ts`（JSON-LD）都从条目自动生成。条目加了新字段，记得看一眼它们要不要跟着改。结构化数据只写页面上看得到的事实，不为了搜索引擎编内容。
- **不要手改生成的文件**：`src/styles/fonts.css`、`src/assets/fonts/*.woff2`、`public/og.jpg`、`public/og/*.jpg`、README 里两个 `index` 标记之间的内容。

## Astro 文档

完整文档：https://docs.astro.build

- [路由与页面](https://docs.astro.build/en/guides/routing/)
- [Astro 组件](https://docs.astro.build/en/basics/astro-components/)
- [内容集合](https://docs.astro.build/en/guides/content-collections/)
- [样式](https://docs.astro.build/en/guides/styling/)
