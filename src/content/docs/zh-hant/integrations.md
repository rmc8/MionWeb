---
title: 整合
description: 將 Mion 與 gPodder 用戶端、MCP AI 代理、Mopidy、OpenAPI 工具及 Webhook 連接。
section: Guide
order: 4
---

Mion 提供數種標準介面，讓你能在網頁介面之外收聽、自動化並查詢你的媒體庫。

## gPodder API v2

與 gPodder 相容的 Podcast 用戶端（如 AntennaPod 與 Kasts）同步訂閱、播放位置、裝置、設定、最愛、章節、清單與合併裝置更新。Basic 驗證端點設有速率限制，並對未知帳號進行時間等化處理。最愛可透過 `DELETE /api/2/favorites/{username}` 冪等移除，裝置回傳 `last_sync_at`，Nextcloud gPodder Sync 用戶端可使用 `/index.php/apps/gpoddersync/...` 下的別名。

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

0.2.0 新增一次性配對碼：`POST /api/v1/pairing/codes` 簽發 10 分鐘有效的一次性代碼（與舊版 MionMobile 使用的直接金鑰一併顯示），免驗證且限流的 `POST /api/v1/pairing/exchange` 可將其兌換為 `mobile` 範圍的 API 金鑰。`POST /api/v1/api-keys` 接受顯式 `scope`（`full` 或 `mobile`）；`mobile` 範圍的金鑰即使帳號是管理員或經理也以一般使用者身分運作，且不能管理 API 金鑰。可透過 `POST /api/v1/auth/api-key/rotate`（目前金鑰）或 `POST /api/v1/api-keys/{id}/rotate` 輪替金鑰。`GET /api/v1/version` 回傳 `api_version` 與 `capabilities`，用戶端無需解析版本字串。API 金鑰可透過 `expires_in_days`（1–3650；`0` 或省略表示永久）設定有效期，清單會回傳 `expires_at`，過期金鑰在 API、下載摘要與 gPodder 驗證中皆被拒絕，輪替時保留剩餘有效期，已撤銷的金鑰在 24 小時後從 `GET /api/v1/api-keys` 隱藏。OIDC 登入會輪替既有的 `SSO: <provider>` 金鑰，而非每次都建立新金鑰。

## 雙向同步 API

MionMobile 等同步用戶端可使用 `GET /api/v1/listening-events`、支援 `client_event_id` 去重的 `POST /api/v1/listening-events` 以及包含 `server_time_ms`（用於時鐘偏差補償）的 `GET /api/v1/progress`。進度更新透過 `update_id`（別名 `id`、`client_event_id`）接受冪等鍵，重試時回傳已儲存結果並附 `duplicate: true`。`GET /api/v1/sync/events` 推送含事件 ID 的 SSE 事件，以 `Last-Event-ID` 或 `?last_event_id=` 重連時從記憶體緩衝區重播遺漏事件。舊版行動用戶端以秒傳送的播放進度時間戳會被正規化為毫秒。

已下載的 RSS 摘要除權杖端點外還支援 `?podcast_id=` 與 `?tag_id=` 篩選。

## 媒體代理、轉碼與處理

`/media/episodes/{id}` 以 `Range` / `HEAD` / `If-Range` 透傳、SSRF/DNS 篩選、重新導向驗證、逾時及選用 `MEDIA_PROXY_REFERER` 代理未下載單集；`MEDIA_PROXY_ENABLED=false` 恢復原有的 302 重新導向。啟用 `AUDIO_TRANSCODE_ENABLED=true` 時，`?quality=smooth|standard|high` 與 `?pos=` 會觸發快取的 ffmpeg 轉碼（`transcode/<episode_id>/...`），`GET /api/v1/media/capabilities` 回報可用性。網頁播放器將所有串流單集路由至 `/media/episodes/{id}`，使代理投遞與 Voice Boost 不受跨來源限制。

依 Podcast 處理透過 `PATCH /api/v1/podcasts/{id}/processing` 設定（`processing_mode`、`processed_feed_only`、`skip_segments_enabled` 以及 `include_title_regex` / `include_description_regex` / `min_age_days` / `max_age_days` 篩選）。學習型略過片段透過 `POST /api/v1/episodes/{id}/skip-segments/detect`、`POST /api/v1/episodes/{id}/skip-segments/{segment_id}/report`（由兩名不同使用者或一名管理員停用）以及合併章節、SponsorBlock 與學習結果的 `GET /api/v1/episodes/{id}/skip-segments` 管理。`GET` / `POST /api/v1/episodes/{id}/summary` 回傳抽取式或 LLM 單集摘要。`POST /api/v1/episodes/{id}/cut` 依有效略過片段產生快取的無廣告 MP3。

## yt-dlp 來源、Apple Podcasts 與 stash

啟用 `YTDLP_ENABLED=true` 後，YouTube 單集以音訊下載，單一影片 YouTube URL 建立單集訂閱，`POST /api/v1/podcasts/{id}/youtube/backfill?limit=` 加入頻道或播放清單的舊影片，Twitch 與 Dailymotion 頻道 URL 會正規化為 `/videos` yt-dlp 來源。Apple Podcasts 節目 URL（`podcasts.apple.com/.../id...`）透過 `ITUNES_API_URL` 的 iTunes 查詢解析。Stash（「稍後收聽」）使用 `stash_items` 與 `/api/v1/stash` CRUD/重試端點，支援直接音訊 URL 或 yt-dlp 頁面，並顯示於個人下載摘要中。

## 下載工作與分析

`POST /api/v1/jobs/{id}/cancel` 取消執行中的下載工作，`DELETE /api/v1/jobs` 清理已完成工作，工作更新透過 SSE 同步串流的 `jobs` 事件發佈。`download_events` 記錄完成與失敗的下載，`GET /api/v1/stats/downloads` 依日、Podcast、用戶端與摘要彙整；統計頁面提供下載歷史區塊。

## Webhook

可在設定中為新單集、來源錯誤或 `download_failed` 等事件配置對外 Webhook，支援測試按鈕、HMAC-SHA256 簽章（`X-Mion-Timestamp` / `X-Mion-Signature`）、自訂 `webhook_payload_template` 及多目標 `apprise_urls` 推送。
