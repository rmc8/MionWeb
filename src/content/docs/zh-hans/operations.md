---
title: 运维
description: 维护调度器、数据库迁移、备份、安全注意事项与故障排查。
section: Operations
order: 5
---

Mion 旨在让在 Docker 中自托管时保持低维护成本。两个运行时镜像都定义了每 30 秒轮询 `/up` 的 `HEALTHCHECK`。

## 内置维护调度器

`mion-server` 在主进程内运行定期维护（`POLL_INTERVAL_SECONDS`，最小 `60` 秒）。它负责：

- RSS 订阅源刷新
- 自动下载单集
- 按每个播客的自动入队设置自动将新单集加入队列
- 向订阅者和已关注主持人发送新单集的 Web Push 通知
- 存储清理策略

无需外部 cron 任务。

## 数据库与迁移

- 默认后端：WAL 模式的 SQLite（`/app/data/db/mion.sqlite`）。
- 可选特性开关：`postgres`，用于 PostgreSQL 部署。
- Docker 入口点会在启动服务器之前自动运行未完成的迁移。
- 降级注意：v0.1.10 的迁移 `0001_01_01_000033` 将 `abs_bookmarks` 合并进 `episode_bookmarks` 并删除旧表。升级后降级到 v0.1.9 或更低版本，会导致 Audiobookshelf 书签端点无法工作。

## 备份

Mion 每天使用 `VACUUM INTO` 写入一份一致的 SQLite 快照，并在 `<DB directory>/backups/mion-YYYYMMDD.sqlite` 下保留最新的 7 份。你也可以通过管理 API（`GET /api/v1/system/backup`）下载快照，或在停止容器时复制数据库。请单独保存媒体目录与 `server_settings.json`。

## 反向代理与 Host 头

在内部代理 Mion（例如从另一个容器代理）时，如果部署有要求，请确保 `Host` 头与配置的域名一致，并正确转发 `/api/v1/...` 请求。若设置 `PROXY_AUTH_ENABLED=true`，请仅通过可信反向代理公开 Mion，并确保代理覆盖或移除配置的身份请求头且阻止客户端直接访问。

## 故障排查

- **缺少 `APP_KEY` 警告**：在对外暴露服务器之前，将 `APP_KEY` 设置为 base64 编码的 32 字节随机密钥。
- **绑定挂载权限错误**：确保挂载的主机目录对 UID/GID `1000:1000` 可写。
- **内部 Qdrant/Ollama 无法访问**：当指向回环或局域网端点时，设置 `ALLOW_PRIVATE_URLS=true`。
