# Jianchi Blog

个人技术博客，使用 Astro 静态生成，面向 `blog.jianchi.xyz`。

## 已实现功能

- 首页：科技蓝 Hero、个人简介、最近研究、精选文章
- 分类页：分类数量自动汇总、文章搜索、分类筛选、空状态
- 文章详情：Markdown、代码高亮、表格、引用、图片、标签、阅读时间、目录、上一篇/下一篇
- 工具页：9 个初始工具、搜索、分类筛选、外链新窗口打开
- 关于页：个人介绍、技术方向、GitHub 与 Email 独立配置
- SEO：独立 title/description、Open Graph、canonical、JSON-LD、sitemap、robots
- 可用性：移动端导航、响应式布局、404、跳过导航、减少动态效果偏好
- 部署：GitHub Actions 构建、SSH + rsync 上传、原子切换版本、保留最近 5 个版本

## 技术栈

- Astro 7
- TypeScript
- Astro Content Collections
- Markdown / MDX
- `@lucide/astro` 图标
- `@astrojs/sitemap`
- pnpm 11
- Node.js 22.23.4 或更高的 22.x 版本

网站是 SSG 静态产物。服务器只需要 Nginx，不需要长期运行 Node.js。

## 本地开发

```bash
corepack enable
pnpm install
pnpm dev
```

开发地址通常为 `http://localhost:4321`。

类型检查与生产构建：

```bash
pnpm check
pnpm build
pnpm verify
pnpm preview
```

生产文件输出到 `dist/`。

## 内容管理

文章位于 `src/content/blog/`，新增 `.md` 或 `.mdx` 文件即可。frontmatter 使用以下字段：

```yaml
---
title: "文章标题"
description: "用于列表和 SEO 的摘要"
slug: "stable-english-slug"
category: "开发"
pubDate: 2026-11-28T10:00:00+08:00
updatedDate: 2026-11-28T12:00:00+08:00
tags: ["Astro", "TypeScript"]
featured: false
draft: false
cover: "https://images.example.com/cover.webp"
coverAlt: "封面描述"
---
```

- `category` 只能使用：`网络安全`、`Linux`、`Docker`、`开发`、`数据库`
- `slug` 必须稳定，只使用小写字母、数字和连字符
- `draft: true` 的文章不会进入页面与 RSS
- `cover` 可使用本地路径或 R2 自定义域名

工具数据位于 `src/data/tools.ts`。新增工具只需追加一个满足 `Tool` 类型的对象。

站点文案、技术方向与导航位于 `src/data/site.ts`。

## 联系信息配置

复制 `.env.example` 为 `.env`，填写真实值：

```dotenv
PUBLIC_GITHUB_URL=https://github.com/shiwei404
PUBLIC_EMAIL=lin88819@qq.com
```

GitHub 已预配置为 `https://github.com/shiwei404`，Email 已预配置为 `lin88819@qq.com`。如果 Repository Variables `PUBLIC_GITHUB_URL` 或 `PUBLIC_EMAIL` 存在，则会覆盖默认值。微信联系方式为 `Blue_7819`。GitHub Actions 已从 Repository Variables 读取这两个 `PUBLIC_*` 变量。

## GitHub Actions 部署

workflow 位于 `.github/workflows/deploy.yml`，触发条件为：

- push 到 `main`
- 手动执行 `workflow_dispatch`

部署流程先完成依赖安装、类型检查、构建和文件上传，再切换服务器上的 `current` 软链接。任何上传步骤失败都不会影响当前线上版本。

### GitHub Secrets

在仓库 `Settings → Secrets and variables → Actions` 添加：

| Secret | 说明 |
| --- | --- |
| `DEPLOY_HOST` | 阿里云服务器 IP 或域名 |
| `DEPLOY_USER` | 具有发布目录写权限的 SSH 用户 |
| `DEPLOY_PORT` | SSH 端口，未设置时脚本默认 22 |
| `DEPLOY_SSH_KEY` | 部署专用私钥全文 |
| `DEPLOY_KNOWN_HOSTS` | 服务器公钥 host key，可由可信环境执行 `ssh-keyscan` 得到 |

不要提交私钥或服务器密码。建议使用只允许发布目录写入的专用账号。

### 服务器初始化

在 Ubuntu 22.04 上安装 Nginx、rsync 与 openssh-server：

```bash
sudo apt update
sudo apt install -y nginx rsync openssh-server
sudo mkdir -p /var/www/jianchi-blog/releases
sudo chown -R deploy:deploy /var/www/jianchi-blog
```

将上方用户替换为实际 `DEPLOY_USER`。部署账号需要对 `/var/www/jianchi-blog` 有写权限。

`deploy/nginx/jianchi-blog.conf` 提供基础 Nginx 配置：

```bash
sudo cp deploy/nginx/jianchi-blog.conf /etc/nginx/sites-available/jianchi-blog
sudo ln -s /etc/nginx/sites-available/jianchi-blog /etc/nginx/sites-enabled/jianchi-blog
sudo nginx -t
sudo systemctl reload nginx
```

配置 HTTPS 时，可在 Nginx 或云负载均衡层接入证书。切换 HTTPS 前先验证域名解析、80 端口和 Nginx 配置。

### 发布目录

```text
/var/www/jianchi-blog/
├── releases/
│   ├── <commit-id>/
│   └── <commit-id>/
└── current -> releases/<commit-id>
```

workflow 会保留最近 5 个版本。手动回滚时，将 `current` 指向一个已存在的 release：

```bash
sudo ln -sfnT /var/www/jianchi-blog/releases/<commit-id> /var/www/jianchi-blog/current
```

## Notion 与 R2 后续接入

当前版本只预留内容字段与目录，不包含 Notion MCP 或 R2 上传逻辑。接口说明见 `tools/notion-mcp/README.md`。

后续脚本需要保证：

- 只生成 Markdown，不把 MCP 逻辑写入 Astro 前端
- frontmatter 与当前 schema 完全一致
- slug 不随标题自动变化
- 图片直接使用 R2 自定义域名
- Notion Token、R2 Key 只存在于服务端环境或 GitHub Secrets

## 当前限制

- 暂无后台管理界面
- 暂未实现真正的 Notion MCP 自动发布
- 暂未实现 R2 图片上传与迁移
- 服务器部署参数需要按实际环境填写
- 当前目录没有绑定远程 GitHub 仓库，首次推送前需要创建或关联 remote
