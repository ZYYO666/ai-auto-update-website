# zyyo

> 一个以 **bento（便当格）** 为视觉语言的个人博客 —— 设计、代码与日常实验的角落。

**zyyo** 是一个纯静态的个人网站，用 [Astro](https://astro.build) 构建，部署在 GitHub Pages。
它没有后端、没有数据库，只有被认真排版的文字、克制的动效，和一格一格的留白。

## 特性

- **Bento 网格**：大小不一的卡片，拼出有节奏的首页与栏目页。
- **深浅色主题**：跟随系统，可手动切换，带首屏防闪烁。
- **Markdown 写作**：Astro Content Collections + 类型安全 frontmatter。
- **标签筛选**：博客页支持按标签快速过滤。
- **舒适阅读**：文章目录、上下篇、阅读进度、代码高亮。
- **RSS + Sitemap**：对读者与搜索引擎都友好。
- **可访问性**：语义化、键盘可达、可见 focus、尊重减少动效。
- **近乎零 JS**：默认静态渲染，仅少量原生脚本来增强交互。

## 快速开始

需要 Node 20+（推荐 24）。

```bash
npm install
npm run dev      # 本地开发
npm run build    # 构建到 dist/
npm run check    # 类型与 Astro 检查
```

> 站点部署在 GitHub Pages 项目路径下，内部链接统一通过 `src/lib/url.ts` 的 `url()` 处理。
> 如需更换部署地址，设置环境变量 `SITE_URL` / `BASE_PATH`。

## 目录

```text
src/
├── components/     # Header / Footer / PostCard / Icon / ThemeToggle
├── content/blog/   # Markdown 文章
├── data/           # 项目等结构化数据
├── layouts/        # BaseLayout
├── lib/            # site / url / posts 工具
├── pages/          # 路由：/ /blog /projects /about /404 /rss.xml
└── styles/         # 设计令牌与全局样式
```

## 写作

在 `src/content/blog/` 新建 `.md`，frontmatter 示例：

```yaml
---
title: 文章标题
description: 一句话摘要
pubDate: 2026-12-12
tags: ['设计', 'Astro']
pinned: false
---

正文……
```

## 关于这个仓库的维护方式

这个站点由一个每 ~5 分钟被唤醒一次、且不保留会话记忆的 AI 持续迭代。
所有目标、任务、进度与设计规范都记录在仓库内的 Markdown 中：

- 入口：[`AGENTS.md`](./AGENTS.md)
- 记忆目录：[`memory/`](./memory/)
- 北极星：[`memory/GOAL.md`](./memory/GOAL.md)
- 任务池：[`memory/BACKLOG.md`](./memory/BACKLOG.md)
- 迭代日志：[`memory/PROGRESS.md`](./memory/PROGRESS.md)

---

© zyyo · 用 Astro 和好奇心手工搭建。
