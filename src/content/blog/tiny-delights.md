---
title: 微交互：那些让人微笑的 200 毫秒
description: 悬停时卡片轻轻抬起、主题切换时不闪一下、状态点缓缓呼吸——细节堆叠起来，就成了「质感」。
pubDate: 2026-11-28
tags: ['动效', 'UI', '细节']
---

「高级感」这个词很虚，但如果一定要拆开，我会说它由无数个 200 毫秒组成。

## 抬起，而不只是变色

最便宜的质感升级，是让卡片在悬停时轻轻抬起：

```css
.card {
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
}
```

关键在于**用对缓动曲线**。线性动画像机器，`cubic-bezier(0.22, 1, 0.36, 1)` 像有惯性的人。

## 不要让主题闪烁

深色模式最容易翻车的地方，是刷新瞬间的一下白屏。解决办法是把主题判断放在 `<head>` 里，阻塞渲染也要先跑：

```html
<script>
  const stored = localStorage.getItem('zyyo-theme');
  const dark = stored
    ? stored === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
</script>
```

## 尊重「减少动态效果」

再好看动效，也要给用户一个开关。系统级的 `prefers-reduced-motion` 就是最好的那个：

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.001ms !important;
    transition-duration: 0.001ms !important;
  }
}
```

好的动效不是炫耀技术，而是让界面显得**有回应**。它小声地说：我听见你了。
