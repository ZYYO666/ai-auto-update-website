interface Project {
  title: string;
  description: string;
  href: string;
  year: string;
  status: 'building' | 'shipped' | 'experiment' | 'planned';
  tags: string[];
  icon: string;
  accent: 'accent' | 'indigo' | 'mint' | 'amber' | 'violet';
}

export const projects: Project[] = [
  {
    title: 'zyyo.blog',
    description:
      '你正在看的这个站点。一个用 Astro 构建、以 bento 为视觉语言的个人博客，也是我持续迭代的实验场。',
    href: 'https://github.com/ZYYO666/ai-auto-update-website',
    year: '2026',
    status: 'building',
    tags: ['Astro', 'CSS', 'Design'],
    icon: 'layers',
    accent: 'indigo',
  },
  {
    title: 'Bento UI Notes',
    description:
      '一份关于网格、圆角与留白的设计笔记，收集我在做界面时反复用到的模式和小技巧。',
    href: 'https://github.com/ZYYO666',
    year: '2026',
    status: 'experiment',
    tags: ['Design System', 'Notes'],
    icon: 'compass',
    accent: 'mint',
  },
  {
    title: 'Tiny Delights',
    description:
      '一组微交互小样：悬停、过渡、状态反馈。目标是用最少的代码，换来最多的「手感」。',
    href: 'https://github.com/ZYYO666',
    year: '2026',
    status: 'planned',
    tags: ['Motion', 'UI'],
    icon: 'sparkles',
    accent: 'amber',
  },
  {
    title: 'Reading Shelf',
    description:
      '我的书架与摘录。把读过的书、划过的句子整理成可以慢慢翻阅的静态页面。',
    href: 'https://github.com/ZYYO666',
    year: '2025',
    status: 'planned',
    tags: ['Content', 'Astro'],
    icon: 'book',
    accent: 'violet',
  },
];
