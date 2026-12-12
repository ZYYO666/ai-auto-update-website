---
title: 设计令牌：让界面自己会呼吸
description: 颜色、圆角、阴影和动效曲线——把设计决策抽成变量之后，主题切换和细节迭代都变得轻盈。
pubDate: 2026-12-06
tags: ['设计', 'CSS', '设计系统']
---

如果让我只保留一条前端设计建议，那会是：**把魔法数字变成有名字的变量**。

## 从一堆散落的数值开始

最初的 CSS 可能是这样的：

```css
.card {
  border-radius: 22px;
  box-shadow: 0 12px 32px -12px rgba(27, 26, 23, 0.16);
  background: #fffdf8;
}
```

它能跑，但每改一次主题，你就要在几十个文件里做同样的替换。于是我把它们收拢成令牌：

```css
:root {
  --radius: 22px;
  --shadow-md: 0 12px 32px -12px rgba(27, 26, 23, 0.16);
  --card: #fffdf8;
}
```

现在，深色模式只是一个选择器的事：

```css
:root[data-theme='dark'] {
  --card: #16161b;
  --shadow-md: 0 16px 40px -16px rgba(0, 0, 0, 0.7);
}
```

## 令牌是设计的词汇表

我喜欢把设计系统想成一种语言。颜色是形容词，间距是标点，圆角和阴影是语气。当你给它们命名，你就能用更少的词，表达更完整的意思。

- `--radius-sm / --radius / --radius-lg`：同一套亲密关系。
- `--shadow-sm → --shadow-lg`：层级越深，越靠近用户。
- `--ease`：所有过渡共享同一条呼吸曲线。

## 让颜色自己混合

CSS 的 `color-mix()` 让令牌之间可以互相派生：

```css
.card--accent {
  background: linear-gradient(
    150deg,
    color-mix(in oklab, var(--accent-soft) 70%, var(--card)),
    var(--card)
  );
}
```

改一个 `--accent`，整个界面的气氛就跟着变了。这种「牵一发而动全身」的感觉，才是设计系统最迷人的地方。
