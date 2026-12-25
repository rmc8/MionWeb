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

RSS 刷新使用按播客自适应的间隔（`podcasts.fetch_interval_seconds`，根据近期发布节奏计算 1～24 小时）。调度器会跳过 `next_fetch_at` 尚未到期的订阅源；打开播客页面时，若上次获取已超过一小时则会刷新（响应中的 `refreshing`）。

无需外部 cron 任务。

## 数据库与迁移

- 默认后端：WAL 模式的 SQLite（`/app/data/db/mion.sqlite`）。
- 可选特性开关：`postgres`，用于 PostgreSQL 部署。
- Docker 入口点会在启动服务器之前自动运行未完成的迁移。
- v0.1.13 新增 `listening_events.client_event_id`（`0001_01_01_000037`）以及 `password_reset_tokens`、`passkey_credentials` 表（`0001_01_01_000038`）。
- v0.1.11 新增唯一的 `users.oidc_sub`（`0001_01_01_000035`）与 `podcasts.fetch_interval_seconds`（`0001_01_01_000036`）；没有 `oidc_sub` 的现有 OIDC 账户不会按电子邮件关联。
- 降级注意：v0.1.10 的迁移 `0001_01_01_000033` 将 `abs_bookmarks` 合并进 `episode_bookmarks` 并删除旧表。升级后降级到 v0.1.9 或更低版本，会导致 Audiobookshelf 书签端点无法工作。

## 监控与功能状态

`GET /metrics` 以 Prometheus 格式暴露实例健康状况、播客/YouTube 同步数量、媒体占用与数据库大小。管理员可调用 `GET /api/v1/system/features` 或查看设置中的功能状态卡片。

## 备份

Mion 每天使用 `VACUUM INTO` 写入一份一致的 SQLite 快照，并在 `<DB directory>/backups/mion-YYYYMMDD.sqlite` 下保留最新的 7 份。你也可以通过管理 API（`GET /api/v1/system/backup`）下载快照，或在停止容器时复制数据库。请单独保存媒体目录与 `server_settings.json`。

## 反向代理与 Host 头

在内部代理 Mion（例如从另一个容器代理）时，如果部署有要求，请确保 `Host` 头与配置的域名一致，并正确转发 `/api/v1/...` 请求。若设置 `PROXY_AUTH_ENABLED=true`，请仅通过可信反向代理公开 Mion，并确保代理覆盖或移除配置的身份请求头且阻止客户端直接访问。

## 故障排查

- **缺少 `APP_KEY` 警告**：在对外暴露服务器之前，将 `APP_KEY` 设置为 base64 编码的 32 字节随机密钥。
- **绑定挂载权限错误**：确保挂载的主机目录对 UID/GID `1000:1000` 可写。
- **内部 Qdrant/Ollama 无法访问**：当指向回环或局域网端点时，设置 `ALLOW_PRIVATE_URLS=true`。
- **播放失败**：设置 → 诊断会显示服务器版本、客户端信息以及最近的 API、播放和窗口错误，并可复制诊断信息。播放失败对话框会区分混合内容、重定向/CORS/Referer、网络和解码错误，并提供重试、下载并播放、在外部播放器中打开操作。
- **键盘快捷键**：按 `?`（或页眉的键盘按钮）可查看播放、快进/跳转、书签（`B`）、搜索（`/`）和帮助快捷键。
