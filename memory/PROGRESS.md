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

## Iteration 1 · 2026-12-12

- **目标**：补三个小而有感的交互——代码复制、可分享的标签筛选、回到顶部。
- **完成**：
  - **T-013** 文章代码块复制：`[...slug].astro` 把 `.prose pre` 包进 `.code-block`，注入原生复制按钮；悬停 / 聚焦才显形，复制成功显示「已复制」、失败「复制失败」，1.6s 后复位；触屏常显，`prefers-reduced-motion` 关闭过渡。样式见 `global.css` 的 `.code-block` / `.copy-code`。
  - **T-014** 可分享标签筛选：`/blog` 用 `?tag=` 记录状态，加载时恢复、点击 `pushState`、`popstate` 后退可用；非法标签回退「全部」；空结果照旧提示。
  - **T-015** 回到顶部：新增 `BackToTop.astro`（挂在 `BaseLayout`，全站可用），滚动超过 0.9 屏显形，`aria-label` 完整，reduced-motion 用 `auto`。
  - 同步更新 `memory/DESIGN.md` 组件清单。
- **验证**：`npm run check` 通过（0 errors / 0 warnings / 0 hints）；`npm run build` 通过（10 pages）。检查 `dist` 产物包含新脚本与 `.back-to-top`。
- **下一步**：从 Now 领 T-016（视觉再打磨）；随后提升 T-017 `/now` 页与 T-018 项目详情页。T-047 可顺手给复制结果加 `aria-live` 播报。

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
