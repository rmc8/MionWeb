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

不需要外部 cron 工作。

## 資料庫與遷移

- 預設後端：WAL 模式的 SQLite（`/app/data/db/mion.sqlite`）。
- 選用功能旗標：PostgreSQL 部署使用 `postgres`。
- Docker 進入點會在啟動伺服器前自動執行待處理的遷移。
- 降級注意：v0.1.10 的遷移 `0001_01_01_000033` 將 `abs_bookmarks` 合併進 `episode_bookmarks` 並刪除舊表。升級後降級到 v0.1.9 或更低版本，會導致 Audiobookshelf 書籤端點無法運作。

## 備份

Mion 每天使用 `VACUUM INTO` 寫入一份一致的 SQLite 快照，並在 `<DB directory>/backups/mion-YYYYMMDD.sqlite` 保留最新的 7 份。你也可以從管理 API（`GET /api/v1/system/backup`）下載快照，或在容器停止時複製資料庫。媒體目錄與 `server_settings.json` 請另行備份。

## 反向代理與 Host 標頭

在內部代理 Mion 時（例如從其他容器存取），若你的部署有所要求，請確保 `Host` 標頭與你設定的網域相符，並正確轉送 `/api/v1/...` 請求。若設定 `PROXY_AUTH_ENABLED=true`，請僅透過可信反向代理公開 Mion，並確保代理覆寫或移除設定的身分標頭且阻止用戶端直接存取。

## 疑難排解

- **缺少 `APP_KEY` 警告**：在對外公開伺服器前，請將 `APP_KEY` 設為 base64 編碼的 32 位元組隨機金鑰。
- **綁定掛載權限錯誤**：請確保掛載的主機目錄可由 UID/GID `1000:1000` 寫入。
- **內部 Qdrant/Ollama 無法連線**：指向迴路或區網路徑時，請設定 `ALLOW_PRIVATE_URLS=true`。
