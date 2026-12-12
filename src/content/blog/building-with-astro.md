---
title: 用 Astro 搭一个几乎零成本的纯静态博客
description: 从零开始记录本站的技术选型：Astro、内容集合、GitHub Pages，以及为什么纯静态依然浪漫。
pubDate: 2026-12-10
tags: ['Astro', '工程', '静态站点']
---

我把这个博客刻意做得很「轻」：没有数据库，没有服务端，构建产物就是一堆 HTML、CSS 和一点点 JavaScript。部署在 GitHub Pages 上，成本是零，速度是满格。

## 为什么选 Astro

Astro 最打动我的一点是它的默认值——**默认不给你发 JavaScript**。页面在构建时就被渲染成静态 HTML，需要交互的地方再按需水合。

```bash
npm create astro@latest
npm run dev
```

对于内容型站点，这几乎是最优解：可读、可缓存、可被搜索引擎好好理解。

## 内容集合：把文章当数据

Astro 的内容集合让我可以用 frontmatter 描述每一篇文章：

```yaml
---
title: 用 Astro 搭一个纯静态博客
description: ...
pubDate: 2026-12-10
tags: ['Astro', '工程']
---
```

然后在页面里查询、排序、过滤：

```ts
const posts = await getCollection('blog');
const published = posts
  .filter((post) => !post.data.draft)
  .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
```

类型安全，又不需要维护一个 CMS。

## 部署，然后忘掉它

推送到 `main`，GitHub Actions 帮我构建、上传、发布。剩下的时间，我只需要关心内容本身。

| 项目 | 选择 |
| --- | --- |
| 框架 | Astro |
| 内容 | Markdown + 内容集合 |
| 样式 | 手写 CSS + 设计令牌 |
| 部署 | GitHub Pages |
| 成本 | 0 元 |

纯静态不是妥协，而是一种克制。它逼我把注意力放回到真正重要的东西上：文字、排版，和一个让人愿意停留的界面。
