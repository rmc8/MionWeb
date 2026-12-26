---
title: 維運
description: 維護排程器、資料庫遷移、備份、安全注意事項與疑難排解。
section: Operations
order: 5
---

Mion 在 Docker 中自架時設計為低維護成本。兩個執行階段映像檔都定義了每 30 秒輪詢 `/up` 的 `HEALTHCHECK`。

## 內建維護排程器

`mion-server` 在主程序內執行定期維護（`POLL_INTERVAL_SECONDS`，最小 `60` 秒）。負責：

- RSS 摘要更新
- 自動下載單集
- 依每個 Podcast 的自動佇列設定，自動將新單集加入佇列
- 向訂閱者與已追蹤主持人發送新單集的 Web Push 通知
- 儲存清理原則
- 透過 yt-dlp 重新下載陳舊 YouTube 媒體並更新 SponsorBlock 片段（`YTDLP_REDOWNLOAD_DAYS`），以及失敗重試（`YTDLP_RETRY_MAX`，每個週期彙整為一個失敗摘要 Webhook）

RSS 更新使用依 Podcast 自適應的間隔（`podcasts.fetch_interval_seconds`，依近期發佈節奏計算 1～24 小時）。排程器會略過 `next_fetch_at` 尚未到期的摘要；開啟 Podcast 頁面時，若上次取得已超過一小時則會更新（回應中的 `refreshing`）。

不需要外部 cron 工作。

## 資料庫與遷移

- 預設後端：WAL 模式的 SQLite（`/app/data/db/mion.sqlite`）。
- 選用功能旗標：PostgreSQL 部署使用 `postgres`。
- Docker 進入點會在啟動伺服器前自動執行待處理的遷移。
- v0.2.1 新增 `api_keys.expires_at`（`0001_01_01_000047`）。
- v0.2.0 新增 `download_events`、`episode_skip_segments`、`skip_segment_reports`（`0001_01_01_000040`）、`episode_summaries`（`0001_01_01_000041`）、Podcast 摘要篩選欄位（`0001_01_01_000042`）、`stash_items`（`0001_01_01_000043`）、`podcasts.youtube_single_video_id`（`0001_01_01_000044`）、gPodder 同步資料表與 `progress_update_receipts`（`0001_01_01_000045`），以及 `pairing_codes` 與 API 金鑰範圍（`0001_01_01_000046`）。
- v0.1.14 新增 `push_preferences` 與 `push_notifications`（`0001_01_01_000039`）。
- v0.1.13 新增 `listening_events.client_event_id`（`0001_01_01_000037`）以及 `password_reset_tokens`、`passkey_credentials` 資料表（`0001_01_01_000038`）。
- v0.1.11 新增唯一的 `users.oidc_sub`（`0001_01_01_000035`）與 `podcasts.fetch_interval_seconds`（`0001_01_01_000036`）；沒有 `oidc_sub` 的現有 OIDC 帳號不會依電子郵件關聯。
- 降級注意：v0.1.10 的遷移 `0001_01_01_000033` 將 `abs_bookmarks` 合併進 `episode_bookmarks` 並刪除舊表。升級後降級到 v0.1.9 或更低版本，會導致 Audiobookshelf 書籤端點無法運作。

## 監控與功能狀態

`GET /metrics` 以 Prometheus 格式提供執行個體健康狀態、Podcast/YouTube 同步數量、媒體用量與資料庫大小。管理員可查詢 `GET /api/v1/system/features` 或檢視設定中的功能狀態卡片。

## 備份

Mion 每天使用 `VACUUM INTO` 寫入一份一致的 SQLite 快照，並在 `<DB directory>/backups/mion-YYYYMMDD.sqlite` 保留最新的 7 份。你也可以從管理 API（`GET /api/v1/system/backup`）下載快照，或在容器停止時複製資料庫。媒體目錄與 `server_settings.json` 請另行備份。

可在執行中的伺服器上透過僅限管理員的 `POST /api/v1/system/backup/restore` 還原備份，將 SQLite 檔案原樣作為請求主體傳送。Mion 會驗證 SQLite 標頭、執行 `PRAGMA integrity_check`、檢查包含目前的行動同步遷移在內的必要資料表，將目前資料庫快照至 `<DB directory>/backups/pre-restore-*.sqlite`，將 WAL/SHM 附屬檔案隨舊資料庫一起移動，替換上傳檔案並重新開啟連線。停止容器後替換 `mion.sqlite` 的離線還原仍然受支援。還原端點依文件接受最大 512 MB 的檔案，替換後會對還原的資料庫套用待執行的遷移，遷移失敗時回復到先前狀態。

## 反向代理與 Host 標頭

在內部代理 Mion 時（例如從其他容器存取），若你的部署有所要求，請確保 `Host` 標頭與你設定的網域相符，並正確轉送 `/api/v1/...` 請求。若設定 `PROXY_AUTH_ENABLED=true`，請僅透過可信反向代理公開 Mion，並確保代理覆寫或移除設定的身分標頭且阻止用戶端直接存取。

## 疑難排解

- **缺少 `APP_KEY` 警告**：未設定時，Mion 會在首次啟動產生並儲存 `APP_KEY` 至 `<DATA_DIR>/db/app_key`。若需要控制工作階段與儲存機密的加密，請設定固定的 base64 編碼 32 位元組金鑰並備份。
- **綁定掛載權限錯誤**：請確保掛載的主機目錄可由 UID/GID `1000:1000` 寫入。
- **內部 Qdrant/Ollama 無法連線**：指向迴路或區網路徑時，請設定 `ALLOW_PRIVATE_URLS=true`。
- **播放失敗**：設定 → 診斷會顯示伺服器版本、用戶端資訊以及最近的 API、播放與視窗錯誤，並可複製診斷資訊。播放失敗對話框會區分混合內容、重新導向/CORS/Referer、網路與解碼錯誤，並提供重試、下載並播放、在外部播放器中開啟操作。
- **鍵盤快捷鍵**：按 `?`（或頁首的鍵盤按鈕）可查看播放、快進/跳轉、書籤（`B`）、搜尋（`/`）與說明快捷鍵。
