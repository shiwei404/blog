export const siteConfig = {
  name: 'Jianchi Blog',
  brand: 'JIANCHI.',
  title: 'Jianchi Blog | 记录技术，探索更多可能',
  description:
    '专注网络安全、Linux 运维、Docker 部署与 AI 辅助开发。记录学习过程，分享实践经验。',
  url: 'https://blog.jianchi.xyz',
  locale: 'zh_CN',
  language: 'zh-CN',
  timeZone: 'Asia/Shanghai',
  author: {
    name: 'Jianchi',
    role: '计算机技术学习者与实践者',
    intro:
      '计算机技术学习者与实践者，关注网络安全、Linux 系统运维、Docker 容器化部署和 AI 辅助开发。通过实际项目积累技术经验，记录学习过程和问题解决方案。',
    shortIntro:
      '我在真实项目里学习、踩坑与复盘，把复杂的技术问题整理成可以复用的经验。',
  },
  navigation: [
    { label: '首页', href: '/' },
    { label: '分类', href: '/categories/' },
    { label: '工具', href: '/tools/' },
    { label: '关于', href: '/about/' },
  ],
  research: [
    {
      index: '01',
      title: 'Astro 博客搭建',
      description: '用内容集合与静态生成打磨轻量、可维护的写作系统。',
      color: 'blue',
    },
    {
      index: '02',
      title: 'Notion 内容自动发布',
      description: '打通内容整理、Markdown 转换与自动部署链路。',
      color: 'yellow',
    },
    {
      index: '03',
      title: 'Codex 辅助开发',
      description: '把 AI 放进真实工程流程，提升分析与实现效率。',
      color: 'red',
    },
    {
      index: '04',
      title: 'Linux 服务器部署',
      description: '记录 Nginx、权限、发布策略与稳定运行实践。',
      color: 'navy',
    },
  ],
  skills: [
    '网络安全',
    'Linux 运维',
    'Docker',
    'SQL / 数据库',
    'Astro 网站开发',
    'AI 辅助开发',
  ],
  social: {
    githubUrl:
      import.meta.env.PUBLIC_GITHUB_URL?.trim() ||
      'https://github.com/shiwei404',
    githubHandle: '@shiwei404',
    email:
      import.meta.env.PUBLIC_EMAIL?.trim() ||
      'lin88819@qq.com',
    wechat: 'Blue_7819',
  },
} as const;

export type NavigationItem = (typeof siteConfig.navigation)[number];
