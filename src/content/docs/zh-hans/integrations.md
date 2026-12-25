---
title: 集成
description: 将 Mion 与 gPodder 客户端、MCP AI 代理、Mopidy、OpenAPI 工具以及 Webhook 连接。
section: Guide
order: 4
---

Mion 提供了多种标准接口，让你可以在网页界面之外收听、自动化和查询媒体库。

## gPodder API v2

与 gPodder 兼容的播客客户端同步订阅、播放位置与设备。Basic 认证端点带有限流，并对未知账户进行时序均衡处理。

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

## 双向同步 API

MionMobile 等同步客户端可使用 `GET /api/v1/listening-events`、带 `client_event_id` 去重的 `POST /api/v1/listening-events` 以及包含 `server_time_ms`（用于时钟偏差补偿）的 `GET /api/v1/progress`。

## Webhook

可在设置中为新单集、源错误或 `download_failed` 等事件配置出站 Webhook，支持测试按钮、HMAC-SHA256 签名（`X-Mion-Timestamp` / `X-Mion-Signature`）、自定义 `webhook_payload_template` 及多目标 `apprise_urls` 推送。
