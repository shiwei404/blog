---
title: "Linux 故障排查笔记：先看日志，再做判断"
description: "从 systemd、服务日志到端口与资源检查，建立一套不靠猜测的排障顺序。"
slug: "linux-log-troubleshooting"
category: "Linux"
pubDate: 2026-11-10T19:20:00+08:00
tags: ["Linux", "systemd", "排障"]
featured: false
---

服务异常时，最容易犯的错误是立即修改配置。先收集事实往往更快：服务是否运行、端口是否监听、日志里第一条错误是什么、资源是否耗尽。

## 从服务状态开始

```bash
systemctl status my-service --no-pager
journalctl -u my-service --since "30 min ago" --no-pager
```

`status` 给出退出码、主进程和最近几行日志，`journalctl` 用于查看更完整的时间线。重点寻找第一次失败，而不是只读最后一条连带错误。

## 检查端口与进程

```bash
ss -lntp
ps aux | grep my-service
```

如果端口被其他进程占用，服务可能反复重启。容器环境下还需要区分宿主机端口与容器内部端口。

## 检查资源边界

登录缓慢、命令卡顿或服务无响应，可能与磁盘、内存或 inode 有关：

| 资源 | 常用命令 |
| --- | --- |
| 磁盘 | `df -h` |
| inode | `df -i` |
| 内存 | `free -h` |
| CPU 与进程 | `top` / `htop` |
| 打开文件数 | `lsof` |

## 用一条可以复现的请求验证

应用日志显示请求成功，不代表外部访问正常。代理、TLS、DNS、防火墙都可能处在不同层：

```bash
curl -I https://blog.example.com/
curl --resolve blog.example.com:443:203.0.113.10 https://blog.example.com/
```

第二种方式绕过本机 DNS，便于区分解析问题与站点问题。

> 排障顺序应当从事实到推断：服务状态、日志、端口、资源、链路，最后才是配置修改。
