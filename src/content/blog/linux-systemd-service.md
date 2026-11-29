---
title: "用 systemd 管好一个自建服务：最小可用单元配置"
description: "从启动命令、用户权限、重启策略到日志查看，写一份清晰的服务单元。"
slug: "linux-systemd-service"
category: "Linux"
pubDate: 2026-10-14T08:50:00+08:00
tags: ["Linux", "systemd", "运维"]
featured: false
---

临时在终端里启动程序很方便，却无法可靠处理开机启动、异常退出和日志查询。systemd 单元文件可以把这些运行约束固定下来。

## 一个最小服务单元

```ini
[Unit]
Description=Jianchi internal service
After=network.target

[Service]
Type=simple
User=jianchi
WorkingDirectory=/opt/jianchi
ExecStart=/opt/jianchi/current/app
Restart=on-failure
RestartSec=3
NoNewPrivileges=true

[Install]
WantedBy=multi-user.target
```

使用普通用户运行服务，可以降低进程被利用后的影响范围。`NoNewPrivileges` 阻止进程通过 setuid 程序获得更高权限。

## 管理服务生命周期

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now jianchi.service
sudo systemctl restart jianchi.service
sudo systemctl status jianchi.service
```

修改单元文件后要执行 `daemon-reload`。如果只改了应用文件，是否重启取决于服务自身是否支持热加载。

## 日志与资源限制

```bash
journalctl -u jianchi.service --since today
systemd-analyze security jianchi.service
```

`systemd-analyze security` 会给出 sandboxing 建议。不要一次复制所有限制项，应逐项验证应用权限和文件访问。

> 服务配置的目标是让运行方式可重复、失败可观察、权限有边界。
