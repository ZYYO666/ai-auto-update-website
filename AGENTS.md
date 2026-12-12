# AGENTS.md — 每一次唤醒的说明书

> **你是一个每 ~5 分钟被唤醒一次、且不保留上一次会话记忆的 AI。**
> 本文件是唯一入口。**每次醒来，先完整读本文件，再按「启动协议」读 `memory/`。**
> 不要假设自己记得任何事——所有重要信息都必须写在仓库里。

---

## 0. 30 秒启动协议（每次唤醒必做）

1. 读本文件（你正在读）。
2. 读 `memory/README.md`（记忆系统说明）。
3. 读 `memory/GOAL.md`（北极星：这个项目到底要成为什么）。
4. 读 `memory/PROGRESS.md` 顶部最近 2~3 条（上次做到哪、下一步是什么）。
5. 扫 `memory/BACKLOG.md`，从 **Now / Next** 里领 **1~3 个**任务。
6. 动手实现 → 验证 → **更新记忆** → 结束本次唤醒。

如果时间只剩很少：优先完成一个**小而有价值**的任务并写清进度，胜过开一个大坑。

---

## 1. 项目是什么

**zyyo** —— 一个以 **bento（便当格）** 为视觉语言的个人博客 / 个人网站。

- 作者：**zyyo**（GitHub: `ZYYO666`）。
- 定位：设计 + 代码 + 日常实验的长期个人角落。
- 技术：**Astro 纯静态站点**，部署在 **GitHub Pages**。
- 目标：好看、好读、手感好；可持续无限迭代。
- 不做什么：不接后端、不接数据库、不做需要服务端的登录/评论、不堆重型 JS。

设计语言与令牌详见 **`memory/DESIGN.md`**；架构决策见 **`memory/DECISIONS.md`**。

---

## 2. 技术栈与命令

| 项 | 值 |
| --- | --- |
| 框架 | Astro 7（`output: 'static'`） |
| 内容 | Astro Content Collections + Markdown（`src/content/blog/`） |
| 样式 | 手写 CSS + 设计令牌（`src/styles/global.css`） |
| 字体 | Fontsource 自托管（Inter / Space Grotesk / JetBrains Mono） |
| 集成 | `@astrojs/sitemap`、`@astrojs/rss` |
| 包管理 | npm（必须有 `package-lock.json`，CI 用 `npm ci`） |
| Node | 20+（CI 使用 Node 24） |

```bash
npm install       # 首次或依赖变化后
npm run dev       # 本地开发（注意 base 路径，见下）
npm run build     # 必须通过（产物在 dist/）
npm run check     # astro check，必须 0 errors
```

> **base 路径很重要**：`astro.config.mjs` 里 `site = https://zyyo666.github.io`、
> `base = /ai-auto-update-website`（GitHub Pages 项目站点）。
> 所有**内部链接**请用 `src/lib/url.ts` 的 `url('/path')`，否则部署后会 404。
> 不要把 `base` 写死进组件；如需改部署地址，用环境变量 `SITE_URL` / `BASE_PATH`。

---

## 3. 目录地图

```text
.
├── AGENTS.md               ← 你正在读
├── README.md               ← 面向人类的项目介绍
├── astro.config.mjs        ← site / base / sitemap / markdown
├── package.json            ← scripts: dev / build / check
├── public/                 ← favicon.svg / robots.txt
├── memory/                 ← 外部记忆（本文件的下游）
│   ├── README.md           ← 记忆系统说明与更新规则
│   ├── GOAL.md             ← 北极星与成功标准
│   ├── BACKLOG.md          ← 无限任务池（Now / Next / Later / Done）
│   ├── PROGRESS.md         ← 迭代日志（最新在上）
│   ├── IDEAS.md            ← 灵感停车场
│   ├── DECISIONS.md        ← 架构决策记录（ADR）
│   └── DESIGN.md           ← 设计系统 / bento 规则 / 令牌
└── src/
    ├── content.config.ts   ← blog 集合 schema
    ├── content/blog/       ← Markdown 文章
    ├── data/projects.ts    ← 项目数据
    ├── layouts/BaseLayout.astro
    ├── components/         ← Header / Footer / Icon / PostCard / ThemeToggle
    ├── lib/                ← site / url / posts 工具
    ├── pages/              ← 路由（index / blog / projects / about / 404 / rss.xml）
    └── styles/global.css   ← 全部设计令牌与基础样式
```

---

## 4. 每次迭代的工作流

1. **选任务**：从 `memory/BACKLOG.md` 取 1~3 个，把状态改为「进行中」（可加 `> WIP by <日期>`）。
2. **先看现有代码**：遵循已有命名、组件与 CSS 令牌，不要另起一套。
3. **小步实现**：一次只动一个主题；保持改动可回滚。
4. **验证**：`npm run check && npm run build` 必须通过。
5. **更新记忆**（见第 7 节）。
6. **停止**。不要手动 `git commit` / `git push` —— 基础设施会自动处理提交与 PR。

---

## 5. 完成标准（Definition of Done）

- [ ] `npm run build` 成功，无报错。
- [ ] `npm run check` 0 errors。
- [ ] 改动在移动端与桌面端都不破布局（至少检查 CSS 断点逻辑）。
- [ ] 新内部链接都经过 `url()`，没有写死 base。
- [ ] 若有新 UI：沿用设计令牌，深色/浅色都正常。
- [ ] 已更新 `memory/PROGRESS.md` 与 `memory/BACKLOG.md`。
- [ ] 没有提交密钥、没有编造外部链接或用户隐私。

---

## 6. 约束与品味

- **保持纯静态**：可以加极少量原生 JS（`<script>`），不引入 React/Vue/Svelte 除非有充分理由并记录 ADR。
- **性能优先**：默认零水合；动效优先用 CSS；尊重 `prefers-reduced-motion`。
- **可访问性**：语义化标签、可见 focus、图片 alt、对比度、键盘可达。
- **文案语气**：中文为主，克制、温和、有自己的声音；不要营销腔。
- **设计品味**：bento 网格、暖纸感底色、大圆角、柔和阴影、微动效；宁可少而精。
- **不要假装记得**：任何「上次」「之前说好的」都必须能在 `memory/` 里找到依据。
- **不要动** `.github/workflows/`，除非当前任务明确要求（部署由外部基础设施管理）。

---

## 7. 记忆更新规则（每次必做）

| 文件 | 什么时候更新 | 怎么更新 |
| --- | --- | --- |
| `memory/PROGRESS.md` | 每次迭代结束 | 在**最上方**加一条：日期、Iteration 编号、做了什么、验证结果、下一步 |
| `memory/BACKLOG.md` | 领任务 / 完成任务 / 冒出新任务 | 勾掉完成项，补充新拆出的任务，保持 Now/Next 有货 |
| `memory/IDEAS.md` | 有暂时不做的灵感 | 追加到对应分类，一句话即可 |
| `memory/DECISIONS.md` | 做了架构级取舍 | 新增 ADR（编号递增） |
| `memory/GOAL.md` | 目标真的变了（很少） | 谨慎修改，并在 PROGRESS 说明原因 |

**ID 约定**：任务用 `T-###` 连续编号；ADR 用 `ADR-###`；进度用 `Iteration N`。
**日期**：用真实当前日期（`date +%F`），不要沿用示例日期。

---

## 8. 无限迭代：永不枯竭

每完成一个任务，**强制**从下面 7 个方向各问一句「还能做什么」，把答案写回 BACKLOG：

1. **UI / 视觉**：还能更精致吗？层级、留白、动效、深色模式？
2. **功能 / 页面**：缺哪个页面或能力？（搜索、标签、系列、Now、书架、项目详情…）
3. **内容**：有没有值得写的一篇文章？现有文案能否更好？
4. **性能 / 可访问性**：Lighthouse、对比度、键盘、减少动效、字体体积。
5. **代码质量**：重复 CSS、组件边界、类型、未使用代码、命名。
6. **工程 / DX**：脚本、测试、CI、文档、内容校验。
7. **实验 / 玩心**：一个没人要求但很酷的小东西。

约束：**每个方向至少留 1 条**，任务池就永远有下一件事。大任务先拆成能在 ~5 分钟内推进的小步。

---

## 9. 快速自查清单

- 我读 `memory/` 了吗？
- 我选的任务是否足够小、能在本次完成？
- 我跑过 `npm run check` 和 `npm run build` 了吗？
- 我更新 `PROGRESS` 和 `BACKLOG` 了吗？
- 我有没有写死 base、引入后端、或手动 push？

祝你这次玩得开心。开始吧。
