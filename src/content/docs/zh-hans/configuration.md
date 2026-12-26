---
title: 配置
description: 配置环境变量、OIDC/MFA 认证、S3 兼容存储、转写与语义搜索。
section: Guide
order: 3
---

Mion 的大部分行为都通过环境变量和应用内服务器设置来控制。

## 核心环境变量

- `APP_KEY`：`base64:...` 格式的 32 字节随机密钥。未设置时首次启动自动生成并保存到 `<DATA_DIR>/db/app_key`。也用于通过 `enc:v1:`（Encrypt-then-MAC）加密保存的服务器机密（API 密钥、VAPID 私钥、Webhook 密钥与 SMTP 密码）；原有明文值仍可读取。
- `TZ`：时区标识（例如 `UTC` 或 `Asia/Tokyo`）。
- `SERVER_HOST`：绑定地址（Docker 镜像中默认为 `0.0.0.0`）。
- `SERVER_PORT`：监听端口（Docker 镜像中默认为 `8000`）。
- `APP_URL`：实例的公开基础 URL（例如 `https://mion.example.com`）。
- `DATABASE_URL`：SQLite 连接字符串（Docker 内默认指向 `/app/data/db/mion.sqlite`）。
- `POLL_INTERVAL_SECONDS`：内置维护调度器的回退间隔（最小 `60`）。通常设置中的 `refresh_interval_minutes`（15–1440 分钟）会无需重启生效；为 `0` 时使用此环境变量。
- `MAX_PARALLEL_DOWNLOADS`：同时进行的单集下载上限（默认 `2`）。超出的下载会等待空位；磁盘剩余空间不足时以 `507 INSUFFICIENT_STORAGE` 拒绝。
- `MEDIA_PROXY_ENABLED` / `MEDIA_PROXY_REFERER` / `MEDIA_PROXY_TIMEOUT_SECONDS`：通过 Mion 代理未下载单集的音频（默认 `true` / 空 / `30`）。`/media/episodes/{id}` 以 `Range` / `HEAD` / `If-Range` 透传、SSRF/DNS 过滤、重定向校验和超时中继上游音频；`MEDIA_PROXY_ENABLED=false` 恢复原有的 302 重定向。
- `AUDIO_TRANSCODE_ENABLED` / `FFMPEG_BINARY` / `AUDIO_TRANSCODE_CACHE_ENABLED`：可选的 ffmpeg 按需音频转码（默认 `false` / `ffmpeg` / `true`），提供 `smooth`（32 kHz/48 kbps 单声道）、`standard`（44.1 kHz/96 kbps）、`high`（44.1 kHz/128 kbps）MP3 预设。ffmpeg 未内置，启用前需在主机安装。
- `AUDIO_CUT_ENABLED`：使用 `FFMPEG_BINARY` 的可选广告剪除再分发任务（默认 `false`）。`POST /api/v1/episodes/{id}/cut` 生成缓存的去广告 MP3，供 `processing_mode=cut` 的播客使用。
- `YTDLP_ENABLED` / `YTDLP_BINARY` / `YTDLP_COOKIES_FILE` / `YTDLP_AUDIO_QUALITY` / `YTDLP_EXTRA_ARGS`：可选的 yt-dlp 集成，用于 YouTube、Twitch、Dailymotion 与 stash 下载（默认 `false` / `yt-dlp` / 空 / `5` / 空）。yt-dlp 未内置；禁用时 YouTube 单集与非直接 URL 的 stash 无法下载。
- `YTDLP_REDOWNLOAD_DAYS` / `YTDLP_RETRY_MAX`：重新下载超过 N 天的 YouTube 媒体以刷新音质与 SponsorBlock 片段（`0` 禁用，默认 `0`），并将失败的 yt-dlp 下载最多重试 N 次（默认 `2`），每个维护周期汇总为一个失败摘要 Webhook。
- `ITUNES_API_URL`：用于解析 Apple Podcasts 节目 URL 的 iTunes 查询 API 基础 URL（默认 `https://itunes.apple.com`）。

## 安全与 URL 获取

- `ALLOW_PRIVATE_URLS`：仅当需要访问回环/私有服务（例如本地 Ollama 或 Qdrant）时才设为 `true`。否则，出站 HTTP 客户端会阻止私有与保留 IP 段以防止 SSRF。

## 认证（OIDC 与 MFA）

- OIDC SSO（Authorization Code + PKCE S256）：通过 JWKS 校验 ID 令牌签名，检查 `iss` / `aud` / `exp` / `nonce`，并按 `users.oidc_sub` 绑定账户（不再仅凭电子邮件匹配现有账户）
- TOTP 双重认证（带重放保护）
- Passkeys（WebAuthn ES256）无密码登录，在“设置 → 安全”中管理
- SMTP 邮件密码重置（纯 Rust 异步客户端、`AUTH PLAIN`、`POST /api/v1/settings/smtp/test`、`POST /api/v1/auth/password/forgot`、`POST /api/v1/auth/password/reset`）
- 一次性 API 密钥（限定在用户账户范围，供 MCP / 外部工具使用）
- 可选的反向代理请求头认证（`PROXY_AUTH_ENABLED=true`；请求头名称通过 `PROXY_AUTH_HEADER` 设置，默认 `x-forwarded-user`）。仅在会移除客户端身份请求头的可信代理后方启用。

## 存储与媒体

Mion 默认将下载的音频保存在本地，并支持 S3 兼容对象存储（通过 `object_store`）来卸载媒体文件。下载需要媒体卷至少有 16 MB 可用空间，并在写入前检查声明的文件大小。可在设置中配置存储清理策略以限制磁盘占用。

当订阅源没有封面图时，Mion 会从播客网站查找（依次为 `apple-touch-icon`、JSON-LD logo、`og:image`、最大图标、`/favicon.ico`），仅限同一主机或公开主机，每个播客每天最多尝试一次；找不到时保留现有封面。

未下载单集的音频默认通过 Mion（`/media/episodes/{id}`）以 `Range` / `HEAD` / `If-Range` 透传与 SSRF 防护进行代理；`MEDIA_PROXY_ENABLED=false` 可恢复原有的 302 重定向。可选的 ffmpeg 转码（`AUDIO_TRANSCODE_ENABLED=true`）提供 `?quality=smooth|standard|high` 与 `?pos=`，`AUDIO_CUT_ENABLED=true` 可为使用 `processing_mode=cut` 的播客生成缓存的去广告版本。

## 订阅源处理与 yt-dlp

按播客的订阅源处理（`PATCH /api/v1/podcasts/{id}/processing`）可控制 `processing_mode`（`pass_through` / `mark_as_ad_chapters` / `cut`）、`processed_feed_only`、`skip_segments_enabled` 以及入库过滤器（`include_title_regex`、`include_description_regex`、`min_age_days`、`max_age_days`）。单集摘要、学习型跳过片段与 stash（“稍后收听”）可在单集页面和侧边栏中使用。

`YTDLP_ENABLED=true` 可为 YouTube、Twitch、Dailymotion 来源和 stash 下载启用 yt-dlp。单视频 YouTube URL 会创建单集订阅，`POST /api/v1/podcasts/{id}/youtube/backfill?limit=` 可添加频道或播放列表的旧视频，`YTDLP_REDOWNLOAD_DAYS` / `YTDLP_RETRY_MAX` 管理旧媒体刷新与重试。

## 浏览器推送通知

浏览器推送通知使用 Web Push API。首次使用时，Mion 会生成 VAPID 密钥对并保存到 `server_settings.json`。请通过 HTTPS 提供 Mion（或通过 `localhost` 访问），以便浏览器允许 Service Worker 推送订阅。随后在设置 → 通知中为已订阅的节目和已关注的主持人启用通知。

## 转写与语义搜索

可选的单集转写功能可对转写文本进行全文搜索。可在设置中切换 **混合**、**语义**、**关键词** 三种搜索模式，并在需要时触发嵌入索引重建。
