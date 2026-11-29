---
title: "Nginx 安全响应头：先把浏览器侧的基础保护做对"
description: "整理 CSP、HSTS、X-Content-Type-Options 等响应头的实际作用与上线注意事项。"
slug: "security-headers-nginx"
category: "网络安全"
pubDate: 2026-10-29T16:35:00+08:00
tags: ["Nginx", "CSP", "Web 安全"]
featured: false
---

安全响应头不能替代输入校验和服务端鉴权，但它们能以较小成本限制一部分浏览器侧风险。配置时应逐项理解作用，而不是复制一长串规则。

## 常用基础响应头

```nginx
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
```

`nosniff` 阻止浏览器猜测资源类型，`Referrer-Policy` 控制跨站请求携带的引用来源，`Permissions-Policy` 可以关闭不需要的浏览器能力。

## HSTS 的启用前提

```nginx
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
```

启用 HSTS 前，必须确认站点及需要覆盖的子域都能稳定使用 HTTPS。错误配置会让用户在有效期内无法回退到 HTTP。

## CSP 应当逐步收紧

内容安全策略最适合先使用 Report-Only 收集问题，再切换为强制模式。静态博客可以优先限制脚本、样式、图片和连接来源。

```text
default-src 'self';
img-src 'self' https://images.example.com data:;
script-src 'self';
style-src 'self' 'unsafe-inline';
```

`unsafe-inline` 会削弱样式策略。部分轻量脚本确实需要内联时，应评估 nonce 或 hash，而不是长期停留在宽松配置。

> 安全响应头是纵深防御的一层。它的价值来自准确配置与持续验证，而不是数量。
