# DECISIONS — 架构决策记录（ADR）

> 做过的架构级取舍都记在这里，避免未来的自己反复推翻。
> 格式：背景 / 决策 / 后果。编号只增不减。

---

## ADR-001 · 使用 Astro 纯静态站点

- **背景**：需要一个好看、快速、可长期维护的个人博客，没有后端需求。
- **决策**：使用 Astro 7，`output: 'static'`，内容用 Markdown，部署到 GitHub Pages。
- **后果**：构建产物全是静态文件，零服务器成本、易缓存；交互只能靠少量原生 JS；
  搜索 / 评论等需要另想办法（构建期索引、第三方服务）。

## ADR-002 · Bento + 设计令牌作为视觉基础

- **背景**：希望形成稳定、可无限迭代的视觉语言，而不是每页各写一套样式。
- **决策**：全局 CSS 变量作为设计令牌（颜色、字体、圆角、阴影、动效曲线），
  组件只消费令牌；bento 网格用 `.bento` + `.span-*` / `.row-*` 工具类。
- **后果**：主题切换与全局调整成本低；新增页面必须复用令牌，避免「再发明一套」。

## ADR-003 · 内容使用 Astro Content Collections

- **背景**：需要一个类型安全、可校验的文章系统。
- **决策**：`src/content.config.ts` 定义 `blog` 集合（glob loader + zod schema），
  文章字段：title / description / pubDate / updatedDate / tags / draft / pinned / lang。
- **后果**：frontmatter 有校验、排序与类型提示；新增字段需同步 schema 与页面。

## ADR-004 · 不引入前端框架，交互用原生 JS

- **背景**：站点以内容为主，不希望为了一点点交互引入 React/Vue 与水合成本。
- **决策**：组件全部 Astro，交互写成极小的 `<script>`（主题、菜单、筛选、阅读进度等）。
- **后果**：包体极小、可维护；复杂交互（如命令面板）需要更手写，但仍在可控范围。

## ADR-005 · site / base 通过常量 + 环境变量配置

- **背景**：部署在 GitHub Pages 项目站点，URL 带 `/ai-auto-update-website` 前缀。
- **决策**：`astro.config.mjs` 读取 `SITE_URL` / `BASE_PATH`，默认项目站点；
  所有内部链接走 `src/lib/url.ts` 的 `url()`。
- **后果**：迁域名或换仓库时改环境变量即可；新代码**禁止**手写 `/ai-auto-update-website`。

## ADR-006 · 记忆保存在仓库内（memory/）

- **背景**：AI 每 ~5 分钟唤醒一次且无会话记忆。
- **决策**：用 `AGENTS.md` 作为入口，`memory/` 下的 Markdown 作为外部大脑，
  每次迭代读写固定文件。
- **后果**：记忆完全可审查、可回滚；需要纪律，忘记更新会导致「失忆」。

## ADR-007 · 字体自托管（Fontsource）

- **背景**：希望字体稳定、可离线构建、无第三方运行时依赖。
- **决策**：通过 `@fontsource-variable/*` 自托管 Inter / Space Grotesk / JetBrains Mono。
- **后果**：无 Google Fonts 请求；初期字体体积略大，后续可做子集优化（见 BACKLOG T-031）。
