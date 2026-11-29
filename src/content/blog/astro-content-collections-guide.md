---
title: "用 Astro Content Collections 搭建可持续维护的博客"
description: "从内容结构、类型约束到列表与详情页，整理一套适合个人技术博客的 Astro 内容工作流。"
slug: "astro-content-collections-guide"
category: "开发"
pubDate: 2026-11-26T09:30:00+08:00
updatedDate: 2026-11-27T14:20:00+08:00
tags: ["Astro", "TypeScript", "Content Collections"]
featured: true
cover: "/images/blog/astro-content.png"
coverAlt: "Astro 内容集合结构示意图"
---

博客最开始只有两三篇文章时，直接写页面并不会遇到太多问题。但当文章数量增长，标题、分类、摘要和发布时间开始重复出现在首页、分类页和 RSS 中，一套明确的内容模型就变得重要。

## 为什么选择 Content Collections

Astro Content Collections 把 Markdown 文件视为结构化数据。它通过 schema 校验 frontmatter，让构建阶段尽早暴露字段缺失、日期格式错误或分类拼写问题。

<img src="/images/blog/astro-content.png" alt="Astro 内容集合结构示意图" width="1200" height="720" loading="lazy" decoding="async" />

与直接在页面里维护文章数组相比，这种方式有几个明显优势：

- 内容与界面职责分离
- frontmatter 字段拥有 TypeScript 类型
- 列表、详情、分类和 RSS 可以复用同一份数据
- 未来接入 Notion 或自动化脚本时，输出格式保持稳定

## 先定义稳定字段

当前博客使用的核心字段如下：

| 字段 | 类型 | 作用 |
| --- | --- | --- |
| `title` | string | 文章标题 |
| `description` | string | 摘要与 SEO 描述 |
| `slug` | string | 稳定、可读的文章地址 |
| `category` | enum | 受控分类 |
| `pubDate` | date | 首次发布时间 |
| `tags` | string[] | 关键词检索 |
| `featured` | boolean | 是否进入首页精选 |

分类使用枚举看起来限制较多，但它能避免“网络安全”和“安全”同时存在。这种约束在内容持续增长后非常有价值。

```ts
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().min(1),
    category: z.enum(['网络安全', 'Linux', 'Docker', '开发', '数据库']),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
  }),
});
```

## 页面只消费数据

首页先从集合里读取文章，再按发布时间排序、过滤草稿并选出精选内容。页面不需要知道 Markdown 文件具体位于哪个目录，也不需要重复维护标题和分类。

```ts
const posts = sortByDate((await getCollection('blog')).filter(isPublished));
const featuredPosts = posts.filter((post) => post.data.featured).slice(0, 3);
```

当文章被添加、修改或删除时，首页、分类页、文章页与 RSS 会同时更新。数据流保持单向，排查问题也更直接。

> 内容系统的价值不只是“能写文章”，而是让新增内容不需要重新理解页面结构，也不需要手工同步多个入口。

## 为自动化发布留出空间

Notion MCP 接入后，真正需要生成的是一份字段完整、slug 稳定的 Markdown 文件。只要 frontmatter 不变，现有 Astro 页面就无需改动。

下一步我会继续整理图片上传与发布状态回写的边界，让自动化流程只负责内容生产，不侵入前端渲染逻辑。
