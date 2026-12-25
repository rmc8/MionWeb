---
title: 整合
description: 將 Mion 與 gPodder 用戶端、MCP AI 代理、Mopidy、OpenAPI 工具及 Webhook 連接。
section: Guide
order: 4
---

Mion 提供數種標準介面，讓你能在網頁介面之外收聽、自動化並查詢你的媒體庫。

## gPodder API v2

與 gPodder 相容的 Podcast 用戶端同步訂閱、播放位置與裝置。Basic 驗證端點設有速率限制，並對未知帳號進行時間等化處理。

## 內建 MCP 伺服器

Mion 內含 Model Context Protocol（MCP）伺服器端點。使用個人 API 金鑰，AI 用戶端可以：

- 列出 Podcast、單集、播放清單與播放佇列
- 搜尋逐字稿並執行語意搜尋
- 檢視收聽統計並管理佇列／最愛
- 管理單集書籤、播放清單（`update_playlist`、`reorder_playlist`）、智慧播放清單（`list_smart_playlists`、`update_smart_playlist`、`delete_smart_playlist`）、已播放狀態與收件匣封存
- 管理已追蹤主持人（`list_hosts`、`list_host_suggestions`、`follow_host`、`unfollow_host`），以 `refresh_podcast`（`force`）強制重新整理摘要，並透過 `list_podcasts` 與 `get_episode` 讀取 Podcasting 2.0 `persons`

## Mopidy 外掛（`mopidy-mion/`）

直接從 Mopidy 瀏覽 Mion 的 Podcast、佇列、播放清單與媒體庫搜尋。每首曲目都會透過 `GET /api/v1/episodes/{id}/stream-url` 解析全新的播放器串流 URL。

## Audiobookshelf 相容 API

將 Audiobookshelf 相容用戶端指向 `https://<host>/abs`。可使用登入（含 TOTP MFA 驗證碼）、媒體庫、個人化書架、項目、搜尋、封面、支援 Range 的下載／播放、進度、書籤、收藏集、播放清單 CRUD、系列清單／詳情與上傳。書籤端點與 Mion 原生書籤共用 `episode_bookmarks`。

## OpenAPI 規格

後端隨附 OpenAPI 規格（`backend/openapi.json`），可用於針對 `/api/v1/...` 建置自訂腳本、用戶端或儀表板。網頁介面使用依此規格產生的 `openapi-fetch` 型別化用戶端，`pnpm openapi:check` 會驗證每個後端路由都已納入規格。

## 公開分享連結

`POST /api/v1/episodes/{id}/shares` 會建立指向 `/share/{token}` 的公開連結。連結預設永不到期；傳入 `expires_in_seconds`（60 至 2592000）可設定有效期。無期限連結的公開中繼資料回傳 `expires_at: null`。

## 單集書籤

`GET /api/v1/bookmarks` 列出所有單集的書籤。`/api/v1/episodes/{id}/bookmarks` 支援列出、建立、更新備註與刪除單集的書籤。`POST /api/v1/bookmarks/import` 從 `/bookmarks` 頁面匯出的 JSON 匯入書籤，並依 GUID 或 ID 比對單集。

## Podcast Index 趨勢

設定 Podcast Index 憑證後，`GET /api/v1/podcasts/podcastindex/trending` 會回傳趨勢 Podcast；`lang`、`cat` 與 `limit` 為選用參數。「探索」中提供「趨勢」分頁。

## HTTPS 摘要升級

`GET /api/v1/podcasts/https-upgrades` 列出 HTTPS 版本可提供有效摘要的已訂閱 HTTP 摘要（結果快取一天）。`POST /api/v1/podcasts/{id}/upgrade-url` 將 Podcast 切換至該 URL。「探索」預覽會提供 `https_url` 建議，「Podcast」清單提供切換 HTTPS 操作。

## 外部播放器交接

`POST /api/v1/episodes/{id}/external-url` 回傳有效期一小時的簽章媒體 URL。`GET /api/v1/external/media/{episode_id}?token=...` 無需 API 金鑰即可支援 Range 串流；權杖僅限該使用者與該單集。單集選單與頁面提供「在外部播放器中開啟」。YouTube 單集除外。

## 行動裝置配對（MionMobile）

在設定中建立 API 金鑰時，會顯示伺服器 URL 以及供 MionMobile 掃描的 `mion://pair?url=...&api_key=...` 二維碼。伺服器 URL 使用目前來源與 `BASE_PATH`。

## 雙向同步 API

MionMobile 等同步用戶端可使用 `GET /api/v1/listening-events`、支援 `client_event_id` 去重的 `POST /api/v1/listening-events` 以及包含 `server_time_ms`（用於時鐘偏差補償）的 `GET /api/v1/progress`。

## Webhook

可在設定中為新單集、來源錯誤或 `download_failed` 等事件配置對外 Webhook，支援測試按鈕、HMAC-SHA256 簽章（`X-Mion-Timestamp` / `X-Mion-Signature`）、自訂 `webhook_payload_template` 及多目標 `apprise_urls` 推送。
