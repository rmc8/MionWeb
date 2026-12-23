---
title: 設定
description: 設定環境變數、OIDC/MFA 驗證、S3 相容儲存、轉寫與語意搜尋。
section: Guide
order: 3
---

Mion 的大多數行為透過環境變數與應用程式內的伺服器設定控制。

## 核心環境變數

- `APP_KEY`：`base64:...` 格式的 32 位元組隨機金鑰（生產環境必填）。
- `TZ`：時區識別碼（例如 `UTC` 或 `Asia/Tokyo`）。
- `SERVER_HOST`：綁定位址（Docker 映像檔預設為 `0.0.0.0`）。
- `SERVER_PORT`：監聽連接埠（Docker 映像檔預設為 `8000`）。
- `APP_URL`：執行個體的公開基礎 URL（例如 `https://mion.example.com`）。
- `DATABASE_URL`：SQLite 連線字串（Docker 內預設指向 `/app/data/db/mion.sqlite`）。
- `POLL_INTERVAL_SECONDS`：內建維護排程器的回退間隔（最小 `60`）。通常設定中的 `refresh_interval_minutes`（15–1440 分鐘）會無需重啟生效；為 `0` 時使用此環境變數。
- `MAX_PARALLEL_DOWNLOADS`：同時進行的單集下載上限（預設 `2`）。超出的下載會等待空位；磁碟剩餘空間不足時以 `507 INSUFFICIENT_STORAGE` 拒絕。

## 安全與 URL 取得

- `ALLOW_PRIVATE_URLS`：僅在需要存取迴路／私有服務（例如本機 Ollama 或 Qdrant）時設為 `true`。否則對外的 HTTP 用戶端會封鎖私有與保留 IP 範圍，以防範 SSRF。

## 驗證（OIDC 與 MFA）

- OIDC SSO（Authorization Code + PKCE S256）
- TOTP 雙因素驗證（具重播防護）
- 一次性 API 金鑰（範圍限於使用者帳號，供 MCP／外部工具使用）
- 選用的反向代理標頭驗證（`PROXY_AUTH_ENABLED=true`；標頭名稱透過 `PROXY_AUTH_HEADER` 設定，預設 `x-forwarded-user`）。僅在會移除用戶端身分標頭的可信代理後方啟用。

## 儲存與媒體

Mion 預設將下載的音訊儲存在本機，並支援 S3 相容物件儲存（透過 `object_store`）以卸載媒體檔案。下載需要媒體磁碟區至少有 16 MB 可用空間，並在寫入前檢查宣告的檔案大小。可在設定中配置儲存清理原則以限制磁碟用量。

## 瀏覽器推播通知

瀏覽器推播通知使用 Web Push API。首次使用時，Mion 會產生 VAPID 金鑰對並儲存到 `server_settings.json`。請透過 HTTPS 提供 Mion（或透過 `localhost` 存取），以便瀏覽器允許 Service Worker 推播訂閱。隨後在設定 → 通知中為已訂閱的節目與已追蹤的主持人啟用通知。

## 轉寫與語意搜尋

選用的單集轉寫功能可啟用逐字稿全文搜尋。可在設定中將搜尋模式切換為**混合**、**語意**或**關鍵字**，並視需要觸發嵌入索引重建。
