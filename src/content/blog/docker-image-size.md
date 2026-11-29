---
title: "如何把 Docker 镜像做小，同时保持构建可维护"
description: "从基础镜像、多阶段构建、缓存顺序和 .dockerignore 四个方向优化镜像。"
slug: "docker-image-size"
category: "Docker"
pubDate: 2026-10-22T10:15:00+08:00
tags: ["Docker", "镜像优化", "CI"]
featured: false
---

镜像体积会直接影响拉取时间、发布速度和存储成本。优化时不要只看最终数字，还要兼顾构建缓存、调试能力和依赖可复现。

## 从多阶段构建开始

构建依赖通常不需要进入运行镜像。以 Node.js 项目为例：

```dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

FROM nginx:1.27-alpine
COPY --from=build /app/dist /usr/share/nginx/html
```

运行镜像只保留静态产物和 Nginx，不包含源码、包管理缓存和构建工具。

## 让缓存稳定命中

先复制依赖清单，再安装依赖，最后复制源码。这样仅修改页面内容时，不需要重新下载全部依赖。

## 检查不该进入上下文的内容

| 路径 | 是否进入构建 |
| --- | --- |
| `node_modules` | 否 |
| `.git` | 通常否 |
| `dist` | 否 |
| 本地 `.env` | 否 |
| 测试截图 | 否 |

`.dockerignore` 不仅减小上下文，也能降低敏感文件误入镜像的风险。

## 用工具验证，而非凭感觉

```bash
docker build -t blog:local .
docker image ls blog:local
docker history blog:local
```

`docker history` 可以显示各层体积。优化后应重新运行应用测试，确认删减依赖没有破坏实际功能。
