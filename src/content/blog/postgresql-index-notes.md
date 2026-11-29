---
title: "PostgreSQL 索引笔记：从查询计划判断是否需要索引"
description: "不要凭字段名猜索引，用 EXPLAIN、选择性、排序与写入成本判断索引是否值得。"
slug: "postgresql-index-notes"
category: "数据库"
pubDate: 2026-11-05T21:00:00+08:00
tags: ["PostgreSQL", "SQL", "索引"]
featured: false
---

索引能加速查询，但也会增加写入成本和存储占用。是否新增索引，应该由真实查询与执行计划决定，而不是“这个字段经常出现在条件里”这么简单。

## 先拿到实际计划

```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, title, created_at
FROM articles
WHERE status = 'published'
ORDER BY created_at DESC
LIMIT 20;
```

`ANALYZE` 会实际执行语句，不要直接在生产环境对未知写操作使用。关注扫描方式、预估行数与实际行数差异、读取块数以及排序是否落盘。

## 选择性比字段名重要

如果 `status` 只有几种取值，而绝大多数数据都处于已发布状态，单独为它建索引收益可能很低。组合索引可以让筛选和排序共享一条访问路径：

```sql
CREATE INDEX CONCURRENTLY idx_articles_status_created
ON articles (status, created_at DESC);
```

`CONCURRENTLY` 可以减少建索引期间的写阻塞，但耗时更长，失败时会留下无效索引，需要检查 `pg_indexes` 和 `pg_stat_progress_create_index`。

## 观察索引是否被使用

| 视图 | 用途 |
| --- | --- |
| `pg_stat_user_indexes` | 查看索引扫描次数 |
| `pg_stat_statements` | 分析高频查询 |
| `pg_indexes` | 查看索引定义 |

低使用率不一定马上删除。年度报表或灾备查询可能很少执行但非常重要，需要结合业务周期判断。

> 索引优化是一次成本交换：用更多写入和存储，换取特定查询路径上的更少读取。
