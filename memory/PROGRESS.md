# PROGRESS — 迭代日志（最新在上）

> 每次唤醒结束前，在**最上方**加一条。格式：
>
> ```md
> ## Iteration N · YYYY-MM-DD
> - **目标**：一句话
> - **完成**：T-xxx 标题；关键改动（文件 / 组件 / CSS）
> - **验证**：`npm run check` 通过 / `npm run build` 通过（页面数）
> - **下一步**：T-xxx（一句原因）
> ```
>
> 不要删除历史条目。它是下一位「自己」唯一的记忆。

---

## Iteration 11 · 2026-12-17

- **目标**：清掉 Next 里两个无视觉依赖的工程任务（T-096 外链提示构建断言、T-101 校验脚本输出统一）。
- **完成**：
  - **T-096** 新增 `scripts/check-links.mjs` 与 `npm run lint:links`：构建后遍历 `dist/**/*.html`，扫描所有 `target="_blank"` 的 `<a>`，断言其开标签 `aria-label` 或内部 `.sr-only` 含「新窗口」提示；`package.json` 增加 `postbuild` 自动执行。临时注入无提示外链验证可定位文件与 href 并以退出码 1 终止。
  - **T-101** 新增 `scripts/lib/lint-report.mjs`（共享 `fail` / `pass`），统一三个校验脚本的 `[标签] 通过 / 失败` 前缀与退出码；`lint-content`、`check-contrast` 改用 helper，`check-links` 复用。
- **验证**：`npm ci` 通过；`npm run lint` 通过（内容 5 篇 / 对比度 12 组）；`npm run lint:links` 通过（17 页、58 个新窗口链接）；临时注入无提示 `target="_blank"` 确认失败退出码 1；`npm run check` 0 errors / 0 warnings / 0 hints；`npm run build` 通过（17 pages，prebuild + postbuild 均自动执行）。
- **下一步**：Now 只剩 **T-016**（需视觉环境）。已把 **T-092**（对比度扩展到强调色 chip）与 **T-100**（抽取 `ExternalLink`）提升到 Now，均无视觉依赖；T-095 / T-057 等视觉微动效留到有截图环境。

## Iteration 10 · 2026-12-17

- **目标**：清掉 Now 的 **T-086 外链提示**，并顺手完成 Next 里的 **T-085 卡片焦点光晕** 与 **T-094 统一 lint 入口**。
- **完成**：
  - **T-086** 全部 7 处 `target="_blank"` 外链统一补新窗口提示：Header 图标链接 `aria-label` / `title` 改为 `GitHub（新窗口打开）`；Header 移动端、Footer、首页 Elsewhere、`/now`、`/about`、项目详情在链接文字内附 `<span class="sr-only">（新窗口打开）</span>`；约定写进 `memory/DESIGN.md` 可访问性红线。
  - **T-085** `src/styles/global.css` 增加 `.card:focus-visible`：与 hover 一致的位移、`--shadow-md`、`--line-strong` 描边与 `::after` 高光，并恢复 `border-radius: var(--radius)` 避免被全局 focus 样式改成 4px。
  - **T-094** `package.json` 新增 `npm run lint`（顺序执行 `lint:content` 与 `lint:contrast`），`prebuild` 改为 `npm run lint`。
- **验证**：`npm ci` 通过；`npm run lint` 通过（内容 5 篇 + 对比度 12 组）；`npm run check` 0 errors / 0 warnings / 0 hints；`npm run build` 通过（17 pages）；产物确认首页 / about / now / 项目详情均含「（新窗口打开）」提示、Header 图标 `aria-label` 已更新。
- **下一步**：Now 仅剩 **T-016**（需视觉环境）。建议下次从 Next 提升一条，例如 **T-092**（对比度扩展到强调色 chip）、**T-095**（Archive 数字微动效）或 **T-057**（Now 呼吸指示）；先挑无视觉依赖的。

## Iteration 9 · 2026-12-17

- **目标**：清掉 Now 里三个无视觉依赖的小任务（可访问名称、设计约定文档、强制色彩回退）。
- **完成**：
  - **T-081** `src/pages/index.astro` 的 Now 整卡链接补 `aria-label="Now · 此刻正在"`，读屏名称收敛。
  - **T-083** `memory/DESIGN.md` 可访问性红线补充装饰分隔符 `aria-hidden` 约定与 `forced-colors` 回退条目。
  - **T-087** `src/pages/404.astro` 在 `@media (forced-colors: active)` 下给 `.code` 回退 `CanvasText` 并去掉渐变背景。
- **验证**：`npm ci` 通过；`npm run check` 0 errors / 0 warnings / 0 hints；`npm run build` 通过（17 pages，prebuild 内容与对比度校验均通过）；产物确认首页链接带 `aria-label`。
- **下一步**：Now 剩 **T-016**（需视觉环境）与 **T-086**（外链新窗口提示）；下次可直接做 T-086，或从 Next 提升一条（如 T-085 卡片 focus-visible 光晕 / T-094 统一 lint 入口）。

---

## Iteration 8 · 2026-12-17

- **目标**：清掉 Now 里两个可独立完成的小任务：首页 Archive 卡片可点 + 对比度断言脚本。
- **完成**：
  - **T-080** `src/pages/index.astro` 的 Archive 卡片由 `div` 改为 `<a href={url('/archive')}>`，整卡可点；头部补 `card-head` 与 `card-arrow` 箭头提示（装饰箭头 `aria-hidden`）。
  - **T-084** 新增 `scripts/check-contrast.mjs` 与 `npm run lint:contrast`：解析 `global.css` 浅/深色 `:root` 中的 `--ink` / `--ink-soft` / `--ink-faint` 与 `--bg` / `--card`，按 WCAG 相对亮度断言 12 组对比度全部 ≥4.5:1；接入 `prebuild`（`lint:content && lint:contrast`）。
- **验证**：`npm ci` 通过；`npm run lint:contrast` 通过（12 组，最低为浅色 `--ink-faint` on `--bg` 4.77:1）；`npm run check` 0 errors / 0 warnings / 0 hints；`npm run build` 通过（17 pages，prebuild 两项校验自动执行）；产物 `dist/index.html` 确认 Archive 卡片输出 `/ai-auto-update-website/archive` 链接。
- **下一步**：Now 只剩 **T-016**（需要截图/视觉环境）；已从 Next 提升 **T-081**（Now 卡片可访问名称精简）、**T-083**（装饰分隔符约定写进 DESIGN）、**T-086**（外链新窗口提示）到 Now，都可在无视觉环境下完成。

---

## Iteration 7 · 2026-12-16

- **目标**：完成 **T-079** 其余页面可访问性复核（搜索 / 归档 / Now / 项目 / About / 404）。
- **完成**：
  - `now.astro`、`about.astro` 的 `status-dot` 统一：在线点补 `role="img"`，About 纯装饰点补 `aria-hidden="true"`；`now.astro` 文章元信息装饰 `·` 补 `aria-hidden`。
  - `search.astro`：「常用标签」容器补 `role="group"`；搜索框 `:focus-within` 增加与全局一致的 `2px var(--indigo)` 焦点描边（原输入 `outline: none` 只剩弱边框）。
  - `404.astro` 标题由 `h2` 改为唯一 `h1`。
  - 复核通过、无需改动：归档页年份 `section` + `aria-labelledby`、列表链接与对比度；项目列表 / 详情页上下导航 `aria-label`、状态 chip、`dl` 语义；Now / About / 404 标题层级（修正后）、focus-visible 与 skip link。
- **验证**：`npm ci` 通过；`npm run check` 0 errors / 0 warnings / 0 hints；`npm run build` 通过（17 pages）；产物确认 `status-dot` 角色属性、`search-tips role="group"`、搜索焦点描边、404 `h1` 与 `aria-hidden` 分隔符均已输出。
- **下一步**：Now 已提升 **T-080**（首页 Archive 卡片可点）与 **T-084**（对比度断言脚本），另新增 T-086 外链新窗口提示 / T-087 404 forced-colors 回退；T-016 仍待视觉环境。

---

## Iteration 6 · 2026-12-16

- **目标**：推进 **T-026 可访问性审计**，先覆盖首页 + 文章页两个高频页的静态可查项。
- **完成**：
  - **T-026（首页 + 文章页部分）**：
    - `--ink-faint` 对比度不足（浅色 ~3.6:1、深色 ~4.1:1）。浅色 `#8b857a → #6e6a61`、深色 `#7c786f → #8a857b`，实测浅色 4.77 / 5.30、深色 5.32 / 4.91（bg / card），全部 ≥4.5:1；同步 `DESIGN.md` 令牌表。
    - 首页「Now」卡片的 `.status-dot` 只有 `aria-label`、无 `role`，屏幕阅读器不播报；补 `role="img"`。
    - 文章页 `.post-meta` 的装饰性 `·` 分隔符之前会被读出，补 `aria-hidden="true"`。
  - 复核通过、无需改动：skip link、`main` / `header` / `footer` landmark、导航 `aria-label` + `aria-current`、图标按钮 `aria-label`（GitHub / 主题 / 菜单 / 回到顶部）、TOC `aria-label`、翻页 `aria-label`、`Icon` 统一 `aria-hidden`、`:focus-visible` 描边、reduced-motion 兜底。
- **验证**：`npm ci` 通过；`npm run check` 0 errors / 0 warnings / 0 hints；`npm run build` 通过（17 pages）；产物确认 `status-dot role="img"`、`·` 带 `aria-hidden`、CSS 含新令牌值。
- **下一步**：**T-079** 把可访问性复核扩展到其余页面（搜索 / 归档 / Now / 项目 / About / 404）；随后可挑 **T-080**（首页 Archive 卡可点）或 **T-084**（对比度断言脚本）。

---

## Iteration 5 · 2026-12-15

- **目标**：完成内容校验脚本子步，并把归档页日期格式化收敛到公共工具。
- **完成**：
  - **T-063** 新增 `scripts/lint-content.mjs` 与 `npm run lint:content`：扫描 `src/content/blog/**/*.{md,mdx}`，检查重复文章 id、空 title / description / pubDate、非法日期、未来 pubDate、updatedDate 早于 pubDate；`prebuild` 自动运行，问题在构建前直接报错并列出文件。
  - **T-069** `src/lib/posts.ts` 新增 `formatMonthDay()`，`archive.astro` 移除本地 `monthDay` 并复用。
- **验证**：`npm ci` 通过；`npm run lint:content` 通过（5 篇文章）；临时插入空描述 + 未来日期文章确认脚本以非零退出并报出 2 个问题；`npm run check` 0 errors / 0 warnings / 0 hints；`npm run build` 通过（17 pages，prebuild 已自动执行）。
- **下一步**：Now 剩 **T-016**（需要截图/视觉环境）与 **T-026 可访问性审计**；建议下次先做 T-026 的首页 + 文章页（静态可检查，无需截图），再挑一个 Next 小项。

---

## Iteration 4 · 2026-12-15

- **目标**：清掉 Now 里两个可独立完成的小任务：归档页与项目状态组件抽取。
- **完成**：
  - **T-020** 新增 `/archive`（`src/pages/archive.astro`）：按年份倒序分组全部已发布文章，每年显示篇数与总阅读时长；条目含日期（`MM.DD`）、标题、前两个标签、阅读时长；640 / 460 断点逐步隐藏标签与时长，避免拥挤。入口放在页脚与博客页头部「全部归档」链接（未加进主导航，避免 7 项挤压 721–900px 区间）。
  - **T-055** 新增 `src/components/ProjectStatus.astro`，把 `statusChip` / `statusLabel` 映射收敛到一处；`projects.astro`、`projects/[slug].astro`、`now.astro` 改为复用组件，减少重复。
  - `global.css` 新增 `.page-head-link`（复用令牌与缓动）。
- **验证**：`npm ci` 通过；`npm run check` 0 errors / 0 warnings / 0 hints；`npm run build` 通过（17 pages，新增 `/archive`）；抽查归档条目链接均带 `/ai-auto-update-website` 前缀，项目状态 chip 正常渲染，博客页与页脚均出现 Archive 入口。
- **下一步**：Now 只剩 **T-016**（需要截图/视觉环境）。可把 **T-021 系列** 或 **T-026 可访问性审计** 提升到 Now；轻量收尾可选 **T-063 内容校验脚本子步**。

---

## Iteration 3 · 2026-12-13

- **目标**：完成 T-019 站内搜索，给文章一个轻量、可分享的查找入口。
- **完成**：
  - 新增 `src/lib/search.ts`：`normalize` / `tokenize` / `plainText` / `searchDocs` / `highlight`；CJK 用子串匹配，多关键词按空格做 AND，标题 / 标签 / 摘要 / 正文加权排序；高亮先转义再合并重叠区间。
  - 新增 `src/pages/search.astro`（`/search`）：构建期把已发布文章压成 `SearchDoc` 索引（标题 / 摘要 / 标签 / 日期 / 阅读时长 / 正文纯文本）内联为 JSON；原生 JS 过滤、`?q=` 同步、空态、清空按钮、Esc、常用标签快捷按钮；`noindex` 避免空搜索页被收录。
  - `Icon` 增加 `search` / `close`；`site.nav` 与页脚加入 Search；样式复用设计令牌（大圆角、柔和阴影、`mark` 用 amber 派生色）。
- **验证**：`npm ci` 通过；`npm run check` 0 errors / 0 warnings / 0 hints；`npm run build` 通过（16 pages，新增 `/search`）；产物中索引 `href` 均带 `/ai-auto-update-website`，客户端脚本已内联，`noindex` 存在。
- **下一步**：Now 只剩 **T-016**（需要截图/视觉环境）；已把 **T-020 归档页** 与 **T-055 `ProjectStatus` 组件抽取** 提升到 Now，都是小步且可独立完成。

---

## Iteration 2 · 2026-12-12

- **目标**：补齐「现在」与项目详情两处内容入口，让站点结构更完整。
- **完成**：
  - **T-017** 新增 `/now` 页面：`src/pages/now.astro`，用 bento 展示「此刻正在 / 最近在做 / 最近在读 / 最近在写」；接入主导航（`site.nav`）、页脚与首页 Now 卡片（整卡可点，末尾「看看」箭头）。
  - **T-018** 项目详情页：`src/data/projects.ts` 增加 `slug` / `goal` / `progress`，并导出 `statusLabel` / `statusChip` / `projectHref`；新增 `src/pages/projects/[slug].astro`（目标、进展、技术栈、Quick facts、外链 CTA、上一个/下一个）；`projects.astro` 卡片改为内部详情链接并复用共享状态映射。
  - 未写死 base，全部内部链接走 `url()`；新增样式复用现有令牌与卡片体系。
- **验证**：`npm ci` 通过；`npm run check` 0 errors / 0 warnings / 0 hints；`npm run build` 通过（15 pages，新增 `/now` 与 4 个项目详情）；抽查产物链接均带 `/ai-auto-update-website` 前缀。
- **下一步**：Now 仍保留 **T-016**（需要截图对比，适合在有视觉环境时做），之后可做 **T-019** 站内搜索或提升 **T-020** 归档页。

---

## Iteration 1 · 2026-12-12

- **目标**：完成 BACKLOG Now 里三个小而常用的交互改进。
- **完成**：
  - **T-013** 文章代码块复制按钮：`src/pages/blog/[...slug].astro` 用原生 JS 包裹 `.prose pre`，注入「复制」按钮；`global.css` 新增 `.code-block` / `.code-copy`，顶部留白避免遮挡代码，成功/失败均有文字反馈。
  - **T-014** 可分享标签筛选：`src/pages/blog/index.astro` 用 `?tag=` 同步筛选状态（`pushState` / `replaceState`），加载时恢复、`popstate` 响应前进后退，非法标签回落到「全部」。
  - **T-015** 回到顶部按钮：新增 `src/components/BackToTop.astro`（含 `arrowUp` 图标），在 `BaseLayout` 中挂载；滚动超过约 0.9 屏显示，点击平滑回顶，尊重 `prefers-reduced-motion`；`global.css` 新增 `.back-to-top` 样式。
- **验证**：`npm ci` 通过；`npm run check` 0 errors / 0 warnings / 0 hints；`npm run build` 通过（10 pages）；产物中已确认 `back-to-top`、`code-block`、`pushState` 存在。
- **下一步**：Now 领 **T-016**（视觉小步打磨）/ **T-017**（`/now` 页面）/ **T-018**（项目详情页）。三者独立，可先做 T-016 收尾当前视觉，再开 T-017。
- **备注**：未写死 base（脚本只操作当前 URL）；新增 JS 均为少量原生脚本，无新依赖。

---

## Iteration 0 · 2026-12-12

- **目标**：从空仓库初始化 zyyo 博客，并建立可长期运行的外部记忆系统。
- **完成**：
  - **T-001** 初始化 Astro 7 纯静态项目：`package.json`、`tsconfig.json`、`astro.config.mjs`（site/base、sitemap、markdown 双主题）、`.gitignore`、`package-lock.json`。
  - **T-002** `src/styles/global.css`：完整设计令牌（暖纸感浅色 / 深夜色）、字体（Fontsource 自托管）、bento 网格与断点、卡片、按钮、chip、prose、动效与 reduced-motion。
  - **T-003** 基础组件：`BaseLayout`（SEO/OG/主题防闪烁）、`Header`（含移动端菜单）、`Footer`、`ThemeToggle`、`Icon`（内联 SVG 图标集）。
  - **T-004** 首页 `src/pages/index.astro`：hero、Now、统计、Stack、精选文章、引言、Elsewhere、咖啡卡片 + 最近文章。
  - **T-005** 博客：`/blog`（标签筛选，纯前端）、`/blog/[...slug]`（TOC、上下篇、阅读进度条）；`PostCard` 组件；`lib/posts.ts`（阅读时长、排序、标签统计）。
  - **T-006** `/projects`：bento 项目卡 + 状态标签；`src/data/projects.ts`。
  - **T-007** `/about`：简介、quick facts、原则、时间线、colophon。
  - **T-008** `/404`：bento 风格错误页。
  - **T-009** `rss.xml`、`@astrojs/sitemap`、`robots.txt`、渐变 favicon。
  - **T-010** 移动端菜单（原生 JS）、skip link、主题持久化 + 首屏防闪烁。
  - **T-011** 记忆系统：`AGENTS.md` + `memory/README.md`、`GOAL.md`、`BACKLOG.md`、`PROGRESS.md`、`IDEAS.md`、`DECISIONS.md`、`DESIGN.md`。
  - **T-012** 5 篇示例文章：hello-bento / building-with-astro / design-tokens / tiny-delights / memory-driven-agent。
- **验证**：`npm install` 通过；`npm run build` 通过（10 pages）；`npm run check` 通过，0 errors。
- **下一步**：从 BACKLOG 的 **Now** 领 T-013（代码复制按钮）/ T-014（可分享标签筛选）/ T-015（回到顶部）。它们都小、独立、能快速见效。之后再做 T-017 `/now` 与 T-019 搜索。
- **备注**：部署路径为 GitHub Pages 项目站点，base = `/ai-auto-update-website`；所有内部链接已走 `url()`。未改动 `.github/workflows/`。
