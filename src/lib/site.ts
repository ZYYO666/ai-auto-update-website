export const site = {
  name: 'zyyo',
  title: 'zyyo',
  tagline: 'Design-minded developer. Building calm, tactile interfaces.',
  description:
    'zyyo 的个人博客 — 一个关于设计、代码与日常实验的角落。以 bento 风格记录思考、项目与灵感。',
  author: 'zyyo',
  locale: 'zh-CN',
  github: 'https://github.com/ZYYO666',
  nav: [
    { href: '/', label: 'Home' },
    { href: '/blog', label: 'Blog' },
    { href: '/search', label: 'Search' },
    { href: '/now', label: 'Now' },
    { href: '/projects', label: 'Projects' },
    { href: '/about', label: 'About' },
  ],
  socials: [
    { href: 'https://github.com/ZYYO666', label: 'GitHub', icon: 'github' },
    { href: '/rss.xml', label: 'RSS', icon: 'rss' },
  ],
} as const;

export type Site = typeof site;
