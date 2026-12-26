---
title: 集成
description: 将 Mion 与 gPodder 客户端、MCP AI 代理、Mopidy、OpenAPI 工具以及 Webhook 连接。
section: Guide
order: 4
---

Mion 提供了多种标准接口，让你可以在网页界面之外收听、自动化和查询媒体库。

## gPodder API v2

与 gPodder 兼容的播客客户端（如 AntennaPod 和 Kasts）同步订阅、播放位置、设备、设置、收藏、章节、列表与合并设备更新。Basic 认证端点带有限流，并对未知账户进行时序均衡处理。收藏支持通过 `DELETE /api/2/favorites/{username}` 幂等删除，设备返回 `last_sync_at`，Nextcloud gPodder Sync 客户端可使用 `/index.php/apps/gpoddersync/...` 下的别名。

## 内置 MCP 服务器

Mion 内置一个 Model Context Protocol（MCP）服务器端点。使用个人 API 密钥，AI 客户端可以：

- 列出播客、单集、播放列表与播放队列
- 搜索转写文本并运行语义搜索
- 查看收听统计并管理队列/收藏
- 管理单集书签、播放列表（`update_playlist`、`reorder_playlist`）、智能播放列表（`list_smart_playlists`、`update_smart_playlist`、`delete_smart_playlist`）、播放状态与收件箱归档
- 管理已关注主持人（`list_hosts`、`list_host_suggestions`、`follow_host`、`unfollow_host`），用 `refresh_podcast`（`force`）强制刷新订阅源，并通过 `list_podcasts` 与 `get_episode` 读取 Podcasting 2.0 `persons`

## Mopidy 插件（`mopidy-mion/`）

直接在 Mopidy 中浏览 Mion 的播客、队列、播放列表并对媒体库进行搜索。每个曲目都会通过 `GET /api/v1/episodes/{id}/stream-url` 解析出一个新的播放器流 URL。

## 兼容 Audiobookshelf 的 API

将 Audiobookshelf 兼容客户端指向 `https://<host>/abs`。可使用登录（含 TOTP MFA 验证码）、媒体库、个性化书架、项目、搜索、封面、支持 Range 的下载/播放、进度、书签、收藏集、播放列表 CRUD、系列列表/详情和上传。书签端点与 Mion 原生书签共用 `episode_bookmarks`。

## OpenAPI 规范

后端随附一份 OpenAPI 规范（`backend/openapi.json`），可用于基于 `/api/v1/...` 构建自定义脚本、客户端或仪表板。网页界面使用根据此规范生成的 `openapi-fetch` 类型化客户端，`pnpm openapi:check` 用于验证每个后端路由都已写入规范。

## 公开分享链接

`POST /api/v1/episodes/{id}/shares` 会创建指向 `/share/{token}` 的公开链接。链接默认永不过期；传入 `expires_in_seconds`（60 至 2592000）可设置有效期。无期限链接的公开元数据返回 `expires_at: null`。

## 单集书签

`GET /api/v1/bookmarks` 列出所有单集的书签。`/api/v1/episodes/{id}/bookmarks` 支持列出、创建、更新备注和删除单集的书签。`POST /api/v1/bookmarks/import` 从 `/bookmarks` 页面导出的 JSON 导入书签，并按 GUID 或 ID 匹配单集。

## Podcast Index 趋势

配置 Podcast Index 凭据后，`GET /api/v1/podcasts/podcastindex/trending` 返回趋势播客；`lang`、`cat` 和 `limit` 为可选参数。“发现”中提供“趋势”标签页。

## HTTPS 订阅源升级

`GET /api/v1/podcasts/https-upgrades` 列出 HTTPS 版本可提供有效订阅源的已订阅 HTTP 订阅源（结果缓存一天）。`POST /api/v1/podcasts/{id}/upgrade-url` 将播客切换到该 URL。“发现”预览会给出 `https_url` 建议，“播客”列表提供切换 HTTPS 操作。

## 外部播放器交接

`POST /api/v1/episodes/{id}/external-url` 返回有效期一小时的签名媒体 URL。`GET /api/v1/external/media/{episode_id}?token=...` 无需 API 密钥即可支持 Range 串流；令牌仅限该用户和该单集。单集菜单和页面提供“在外部播放器中打开”。YouTube 单集除外。

## 移动端配对（MionMobile）

在设置中创建 API 密钥时，会显示服务器 URL 以及供 MionMobile 扫描的 `mion://pair?url=...&api_key=...` 二维码。服务器 URL 使用当前源站和 `BASE_PATH`。

0.2.0 新增一次性配对码：`POST /api/v1/pairing/codes` 签发 10 分钟有效的一次性代码（与旧版 MionMobile 使用的直接密钥一并显示），无需认证且限流的 `POST /api/v1/pairing/exchange` 可将其兑换为 `mobile` 范围的 API 密钥。`POST /api/v1/api-keys` 接受显式 `scope`（`full` 或 `mobile`）；`mobile` 范围的密钥即使用户是管理员或经理也按普通用户处理，且不能管理 API 密钥。可通过 `POST /api/v1/auth/api-key/rotate`（当前密钥）或 `POST /api/v1/api-keys/{id}/rotate` 轮换密钥。`GET /api/v1/version` 返回 `api_version` 与 `capabilities`，客户端无需解析版本字符串。API 密钥可通过 `expires_in_days`（1–3650；`0` 或省略表示永久）设置有效期，列表会返回 `expires_at`，过期密钥在 API、下载订阅源与 gPodder 认证中均被拒绝，轮换时保留剩余有效期，已撤销的密钥在 24 小时后从 `GET /api/v1/api-keys` 中隐藏。OIDC 登录会轮换已有的 `SSO: <provider>` 密钥，而不是每次都新建。

## 双向同步 API

MionMobile 等同步客户端可使用 `GET /api/v1/listening-events`、带 `client_event_id` 去重的 `POST /api/v1/listening-events` 以及包含 `server_time_ms`（用于时钟偏差补偿）的 `GET /api/v1/progress`。进度更新通过 `update_id`（别名 `id`、`client_event_id`）接受幂等键，重试时返回已保存结果并带 `duplicate: true`。`GET /api/v1/sync/events` 推送带事件 ID 的 SSE 事件，使用 `Last-Event-ID` 或 `?last_event_id=` 重连时从内存缓冲区重放遗漏事件。旧版移动客户端以秒发送的播放进度时间戳会被规范化为毫秒。

已下载的 RSS 订阅源除令牌端点外还支持 `?podcast_id=` 与 `?tag_id=` 过滤。

## 媒体代理、转码与处理

`/media/episodes/{id}` 以 `Range` / `HEAD` / `If-Range` 透传、SSRF/DNS 过滤、重定向校验、超时及可选 `MEDIA_PROXY_REFERER` 代理未下载单集；`MEDIA_PROXY_ENABLED=false` 恢复原有的 302 重定向。启用 `AUDIO_TRANSCODE_ENABLED=true` 时，`?quality=smooth|standard|high` 与 `?pos=` 会触发缓存的 ffmpeg 转码（`transcode/<episode_id>/...`），`GET /api/v1/media/capabilities` 报告可用性。网页播放器将所有流式单集路由到 `/media/episodes/{id}`，使代理投递与 Voice Boost 不受跨域限制。

按播客处理通过 `PATCH /api/v1/podcasts/{id}/processing` 配置（`processing_mode`、`processed_feed_only`、`skip_segments_enabled` 以及 `include_title_regex` / `include_description_regex` / `min_age_days` / `max_age_days` 过滤）。学习型跳过片段通过 `POST /api/v1/episodes/{id}/skip-segments/detect`、`POST /api/v1/episodes/{id}/skip-segments/{segment_id}/report`（由两名不同用户或一名管理员禁用）以及合并章节、SponsorBlock 与学习结果的 `GET /api/v1/episodes/{id}/skip-segments` 管理。`GET` / `POST /api/v1/episodes/{id}/summary` 返回抽取式或 LLM 单集摘要。`POST /api/v1/episodes/{id}/cut` 根据有效跳过片段生成缓存的去广告 MP3。

## yt-dlp 来源、Apple Podcasts 与 stash

启用 `YTDLP_ENABLED=true` 后，YouTube 单集以音频下载，单视频 YouTube URL 创建单集订阅，`POST /api/v1/podcasts/{id}/youtube/backfill?limit=` 添加频道或播放列表的旧视频，Twitch 与 Dailymotion 频道 URL 会规范化为 `/videos` yt-dlp 来源。Apple Podcasts 节目 URL（`podcasts.apple.com/.../id...`）通过 `ITUNES_API_URL` 的 iTunes 查询解析。Stash（“稍后收听”）使用 `stash_items` 与 `/api/v1/stash` CRUD/重试端点，支持直接音频 URL 或 yt-dlp 页面，并显示在个人下载订阅源中。

## 下载任务与分析

`POST /api/v1/jobs/{id}/cancel` 取消运行中的下载任务，`DELETE /api/v1/jobs` 清理已完成任务，任务更新通过 SSE 同步流的 `jobs` 事件发布。`download_events` 记录完成与失败的下载，`GET /api/v1/stats/downloads` 按天、播客、客户端和订阅源聚合；统计页面提供下载历史区域。

## Webhook

可在设置中为新单集、源错误或 `download_failed` 等事件配置出站 Webhook，支持测试按钮、HMAC-SHA256 签名（`X-Mion-Timestamp` / `X-Mion-Signature`）、自定义 `webhook_payload_template` 及多目标 `apprise_urls` 推送。
