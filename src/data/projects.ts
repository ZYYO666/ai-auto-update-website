export type ProjectStatus = 'building' | 'shipped' | 'experiment' | 'planned';
export type ProjectAccent = 'accent' | 'indigo' | 'mint' | 'amber' | 'violet';

export interface Project {
  slug: string;
  title: string;
  description: string;
  goal: string;
  progress: string;
  href: string;
  year: string;
  status: ProjectStatus;
  tags: string[];
  icon: string;
  accent: ProjectAccent;
}

export const statusLabel: Record<ProjectStatus, string> = {
  building: '进行中',
  shipped: '已上线',
  experiment: '实验',
  planned: '计划中',
};

export const statusChip: Record<ProjectStatus, string> = {
  building: 'chip--mint',
  shipped: 'chip--indigo',
  experiment: 'chip--amber',
  planned: 'chip--violet',
};

export function projectHref(project: Project): string {
  return `/projects/${project.slug}`;
}

export const projects: Project[] = [
  {
    slug: 'zyyo-blog',
    title: 'zyyo.blog',
    description:
      '你正在看的这个站点。一个用 Astro 构建、以 bento 为视觉语言的个人博客，也是我持续迭代的实验场。',
    goal:
      '做一个愿意常来坐坐的个人角落：阅读舒服、细节有温度，并且能在每次小小的迭代里慢慢长大。',
    progress:
      '基础页面、文章系统、主题切换、标签筛选与回到顶部已经就位；接下来继续打磨视觉节奏与内容形态。',
    href: 'https://github.com/ZYYO666/ai-auto-update-website',
    year: '2026',
    status: 'building',
    tags: ['Astro', 'CSS', 'Design'],
    icon: 'layers',
    accent: 'indigo',
  },
  {
    slug: 'bento-ui-notes',
    title: 'Bento UI Notes',
    description:
      '一份关于网格、圆角与留白的设计笔记，收集我在做界面时反复用到的模式和小技巧。',
    goal:
      '把零散的界面手感整理成可以复用的模式，让下一次做页面时不用从零开始纠结。',
    progress:
      '正在收集案例与反例，先以博客文章的形式零散发布，之后再考虑整理成独立的小站。',
    href: 'https://github.com/ZYYO666',
    year: '2026',
    status: 'experiment',
    tags: ['Design System', 'Notes'],
    icon: 'compass',
    accent: 'mint',
  },
  {
    slug: 'tiny-delights',
    title: 'Tiny Delights',
    description:
      '一组微交互小样：悬停、过渡、状态反馈。目标是用最少的代码，换来最多的「手感」。',
    goal:
      '证明不用重型框架也能做出细腻的交互，并把每个小样的实现思路讲清楚。',
    progress:
      '还在草图阶段，已经列出一批想做的效果，等待一个周末把它们逐个变成可运行的示例。',
    href: 'https://github.com/ZYYO666',
    year: '2026',
    status: 'planned',
    tags: ['Motion', 'UI'],
    icon: 'sparkles',
    accent: 'amber',
  },
  {
    slug: 'reading-shelf',
    title: 'Reading Shelf',
    description:
      '我的书架与摘录。把读过的书、划过的句子整理成可以慢慢翻阅的静态页面。',
    goal:
      '给读过的书一个安静的归处，也让那些当时打动我的句子有机会被再次读到。',
    progress:
      '数据结构与页面布局已有初步想法，等读书记录攒够一批再正式动工。',
    href: 'https://github.com/ZYYO666',
    year: '2025',
    status: 'planned',
    tags: ['Content', 'Astro'],
    icon: 'book',
    accent: 'violet',
  },
];
