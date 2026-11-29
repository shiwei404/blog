---
title: "从 SSH 加固开始：一台公网 Linux 主机的第一道防线"
description: "禁用密码登录、限制用户、配置防火墙并保留恢复通道，整理一份可执行的基础 SSH 加固清单。"
slug: "linux-ssh-hardening"
category: "网络安全"
pubDate: 2026-11-21T20:10:00+08:00
tags: ["Linux", "SSH", "服务器安全"]
featured: true
cover: "/images/blog/security-grid.png"
coverAlt: "蓝黄色网络安全网格图形"
---

公网服务器开放 SSH 后，暴力登录尝试通常很快就会出现在日志里。真正有效的加固不是堆叠复杂规则，而是先减少暴露面，再保留可靠的恢复路径。

## 修改前先保留会话

远程修改 SSH 配置时，不要关闭当前连接。建议额外打开一个终端，确认新配置可用后再退出旧会话。操作顺序比配置本身更重要。

```bash
sudo cp /etc/ssh/sshd_config /etc/ssh/sshd_config.bak
sudo sshd -t
sudo systemctl reload ssh
```

如果 `sshd -t` 报错，不要重载服务，先根据输出定位配置行。

## 基础配置清单

在 `/etc/ssh/sshd_config` 中确认以下设置：

```text
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
MaxAuthTries 3
LoginGraceTime 30
```

修改密码登录前，必须验证普通管理账号可以通过公钥登录。不同发行版可能把附加配置拆到 `sshd_config.d/`，应同时检查这些文件。

<img src="/images/blog/security-grid.png" alt="网络安全防护示意" width="1200" height="720" loading="lazy" decoding="async" />

## 防火墙与监听地址

只允许可信来源访问管理端口，或者先限制安全组。使用 UFW 时，应先放行必要规则，再启用服务：

```bash
sudo ufw allow from 203.0.113.10 to any port 22 proto tcp
sudo ufw enable
sudo ufw status verbose
```

示例中的 IP 需要替换为真实管理地址。配置前应确认云厂商安全组与系统防火墙规则一致。

## 建立第二恢复通道

至少保留一种不依赖当前 SSH 配置的恢复方式，例如云控制台 VNC、带外管理或临时救援实例。

> 安全配置的目标不是让自己也进不去，而是在可控范围内限制攻击面。

## 验证而不是假设

完成后检查服务状态、监听端口与最近日志：

| 检查项 | 命令 |
| --- | --- |
| 配置语法 | `sudo sshd -t` |
| 服务状态 | `systemctl status ssh` |
| 监听端口 | `ss -lntp` |
| 登录记录 | `journalctl -u ssh --since today` |

加固不是一次性动作。系统更新、人员变化和网络环境调整后，都需要重新审视现有规则。
