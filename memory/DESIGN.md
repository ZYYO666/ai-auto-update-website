# DESIGN — 设计系统与 bento 规则

> 单一事实来源：**`src/styles/global.css`**。本文件是给未来自己的速查表。
> 改设计前先读这里；改完记得同步本文与令牌。

---

## 1. 气质

温暖、克制、有手感的 **bento** 个人空间。像一张收拾得很舒服的桌面：
格子里各放各的，但整体有节奏。

关键词：`暖纸感` · `大圆角` · `柔和阴影` · `留白` · `微动效` · `网格节奏`

---

## 2. 颜色令牌

| 令牌 | 浅色 | 深色 | 用途 |
| --- | --- | --- | --- |
| `--bg` | `#f3f1eb` | `#0c0c0f` | 页面底色（暖纸 / 深夜） |
| `--bg-wash` | `#eae7df` | `#141419` | 次级背景 |
| `--card` | `#fffdf8` | `#16161b` | 卡片底色 |
| `--card-solid` | `#ffffff` | `#1a1a20` | 实心卡片 / 弹层 |
| `--ink` | `#1b1a17` | `#f4f2ee` | 主文字 |
| `--ink-soft` | `#57534b` | `#b7b3aa` | 正文 / 次要文字 |
| `--ink-faint` | `#6e6a61` | `#8a857b` | 标签、辅助信息（已调至 ≥4.5:1） |
| `--line` | `rgba(27,26,23,.09)` | `rgba(255,255,255,.09)` | 分隔线 / 边框 |
| `--line-strong` | `rgba(27,26,23,.16)` | `rgba(255,255,255,.18)` | 强调边框 |

**强调色**（含 soft 版本用于卡片渐变）：

| 名称 | 浅色 | 深色 | 气质 |
| --- | --- | --- | --- |
| `--accent` | `#ff5c47` | `#ff7a66` | 珊瑚红，用于重点 / 置顶 |
| `--indigo` | `#5b6cff` | `#8590ff` | 靛蓝，用于技术 / 精选 |
| `--mint` | `#3ec9a7` | `#5fd8b8` | 薄荷，用于 Now / 状态 |
| `--amber` | `#f4a92c` | `#ffc15e` | 琥珀，用于时间线 / 统计 |
| `--violet` | `#a855f7` | `#c084fc` | 紫罗兰，用于原则 / 玩心 |

> 派生色优先用 `color-mix(in oklab, …)`，不要新增硬编码色值。
> 卡片渐变统一：`linear-gradient(150deg, color-mix(soft 70%, card), card)`。

### 主题切换

- `<html data-theme="light|dark">`。
- 首屏在 `<head>` 内联脚本读取 `localStorage.zyyo-theme` 或系统偏好，**避免闪烁**。
- 切换按钮 `ThemeToggle.astro`，持久化 key：`zyyo-theme`。

---

## 3. 字体与排版

| 令牌 | 字体 | 用途 |
| --- | --- | --- |
| `--font-sans` | Inter Variable + 中文系统字体 | 正文、UI |
| `--font-display` | Space Grotesk Variable | 标题、品牌、数字 |
| `--font-mono` | JetBrains Mono Variable | 标签、元信息、代码 |

- 正文：16px / 1.65；文章正文 `.prose`：1.02rem / 1.78。
- 大标题：`clamp()` 响应式，字距 `-0.03em ~ -0.05em`。
- `.eyebrow`：等宽小字 + 大写 + 字距，作为分区眉标。
- 中英混排：中文用系统字体兜底，英文/数字用 Inter / Space Grotesk。

---

## 4. 圆角 / 阴影 / 间距

```css
--radius-sm: 14px;   /* 小卡片、导航胶囊、代码块 */
--radius:    22px;   /* 标准卡片 */
--radius-lg: 28px;   /* 大卡片 / hero */
--radius-xl: 36px;   /* 保留，尚未大量使用 */
```

阴影从 `--shadow-xs` 到 `--shadow-lg`，越大越「靠近用户」。
Hover 时卡片通常从 `sm` → `md`，并 `translateY(-3px)`。

间距：网格间距 `clamp(0.75rem, 1.6vw, 1.1rem)`；容器最大 1120px；
页面纵向 `clamp(2rem, 6vw, 4rem)`；卡片内边距 `clamp(1.1rem, 2.2vw, 1.55rem)`。

---

## 5. Bento 网格规则

- 桌面 4 列；`≤900px` 2 列；`≤560px` 1 列。
- 工具类：`.span-2` `.span-3` `.span-4` `.row-2` `.row-3`。
- **节奏优先**：一屏内至少有一个「大格」和一个「小格」，避免全部等大。
- 卡片之间留缝，不贴边；允许内容少的卡片留白。
- 进入动画：`.bento > *` 依次 `rise`（位移 + 淡入），仅 `no-preference` 时启用。

当前首页布局（4 列）：

```text
[ hero 2×2 ][ now 2×1 ]
[ hero     ][stat][stack]
[ featured 2×2 ][ quote 2×1 ]
[ featured    ][social][coffee]
```

---

## 6. 组件清单

| 组件 / 类 | 说明 |
| --- | --- |
| `BaseLayout` | HTML 骨架、SEO、OG、主题脚本、Header/Footer |
| `Header` | 品牌、桌面导航、GitHub、主题、移动端菜单 |
| `Footer` | 版权与快捷链接 |
| `ThemeToggle` | 深/浅色切换 + localStorage |
| `Icon` | 内联 SVG 图标（github/rss/arrow/sun/moon/clock/tag…） |
| `PostCard` | 博客卡片：日期、阅读时长、标题、摘要、标签、箭头 |
| `.card` + `.card--{accent,indigo,mint,amber,violet,ink}` | bento 卡片与色调变体 |
| `.btn` / `.btn--primary` | 按钮 |
| `.chip` / `.chip--*` | 标签胶囊 |
| `.prose` | Markdown 正文排版 |
| `.post-layout` / `.post-toc` | 文章正文 + 侧边目录 |
| `.post-nav` | 上一篇 / 下一篇 |
| `.reading-progress` | 顶部阅读进度线 |
| `.filter-btn` | 博客标签筛选按钮 |
| `now.astro` | `/now`：此刻正在 / 最近在做 / 最近在读 / 最近在写 |
| `projects/[slug].astro` | 项目详情：目标、进展、技术栈、Quick facts、上下项目 |
| `.now-item` / `.reading-list` | `/now` 内部列表项与阅读清单 |

---

## 7. 动效

- 统一缓动：`--ease: cubic-bezier(0.22, 1, 0.36, 1)`。
- 时长：hover 0.2–0.45s；进入 0.6–0.7s；大装饰旋转 26s。
- 只动 `transform` / `opacity` / `box-shadow` 等便宜属性。
- **必须**尊重 `prefers-reduced-motion: reduce`（已在全局兜底）。
- 动效的目的是「有回应」，不是炫技。

---

## 8. 可访问性红线

- 所有图标按钮要有 `aria-label` 或可见文字。
- 装饰性分隔符（`·`、箭头、星号等）用 `aria-hidden="true"`，避免被读屏读出；文本里的 `·` 也要单独包 `<span aria-hidden="true">·</span>`。
- 依赖 `background-clip: text` / 透明字的装饰文字，在 `forced-colors: active` 下提供 `CanvasText` 回退。
- 图片必须有 `alt`（装饰图用 `alt=""`）。
- 键盘焦点可见（`:focus-visible`，靛蓝描边）。
- 正文与背景对比度尽可能 ≥ 4.5:1；浅色 `--ink-faint` 只用于辅助小字。
- 页面有 skip link（`跳到主要内容`）。
- 导航当前页用 `aria-current="page"`。
- 外链 `target="_blank"` 要补新窗口提示：图标链接写进 `aria-label`，可见文字链接内附 `<span class="sr-only">（新窗口打开）</span>`。

---

## 9. Do / Don't

**Do**

- 先复用令牌和现有类，再考虑新增。
- 新页面先想「它占据哪几个格子」。
- 深浅色都检查；移动端 560 / 900 断点都看一眼。
- 改动小而完整，一次一个主题。

**Don't**

- 不要引入新的主色 / 字体 / 阴影体系。
- 不要堆渐变色块导致视觉噪音。
- 不要用大段 JS 实现本可 CSS 完成的动效。
- 不要写死 `/ai-auto-update-website`，用 `url()`。
- 不要为了填满网格而硬塞内容——留白也是设计。
