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
- 管理单集书签、播放列表、智能播放列表、播放状态与收件箱归档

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

## Webhook

可在设置中配置出站 Webhook，以便在新单集或任务完成等事件发生时接收通知，并附带一个内置的测试按钮。
