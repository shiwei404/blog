---
title: "Docker Compose 部署 Nginx：从可用到可维护"
description: "用一个静态站点示例梳理 Compose 配置、反向代理、健康检查与日志边界。"
slug: "docker-compose-nginx-deploy"
category: "Docker"
pubDate: 2026-11-15T11:45:00+08:00
tags: ["Docker", "Nginx", "部署"]
featured: true
cover: "/images/blog/docker-layers.png"
coverAlt: "蓝色 Docker 容器分层示意图"
---

把 Nginx 放进容器并不困难，难的是让它持续稳定、容易更新，并且在出现问题时能快速定位。下面以静态博客为例，整理一份偏工程化的 Compose 配置。

## 先拆分职责

示例只包含一个 Nginx 服务。站点构建产物由 CI 写入发布目录，容器只负责读取文件并监听端口。这样容器不承担构建任务，重启与回滚也更清晰。

```yaml
services:
  web:
    image: nginx:1.27-alpine
    restart: unless-stopped
    ports:
      - "8080:80"
    volumes:
      - ./site:/usr/share/nginx/html:ro
      - ./nginx.conf:/etc/nginx/conf.d/default.conf:ro
    healthcheck:
      test: ["CMD", "wget", "-qO-", "http://127.0.0.1/"]
      interval: 30s
      timeout: 3s
      retries: 3
```

<img src="/images/blog/docker-layers.png" alt="Docker 容器分层示意" width="1200" height="720" loading="lazy" decoding="async" />

## 配置中的几个边界

`restart: unless-stopped` 适合长期运行的服务，但无法替代监控。健康检查可以发现 HTTP 层异常，却不会自动替换失败的容器。

挂载目录设为只读，可以避免容器内进程意外修改站点文件。端口只绑定内网地址时，可写成 `127.0.0.1:8080:80`。

| 配置 | 建议 | 原因 |
| --- | --- | --- |
| 站点目录 | 只读挂载 | 降低误写风险 |
| 配置目录 | 版本化 | 方便审计与回滚 |
| 日志 | 设置轮转 | 防止磁盘被占满 |
| 端口 | 限制来源 | 减少直接暴露 |

## 部署前检查

```bash
docker compose config
docker compose pull
docker compose up -d
docker compose ps
docker compose logs --tail=100 web
```

如果构建产物是通过软链接切换的，需要确认挂载路径解析正确。Nginx 的 404、缓存策略与安全响应头也应纳入发布检查。

> 容器只是运行边界，不是可维护性的自动保证。目录、配置、日志和发布流程仍然需要明确设计。
