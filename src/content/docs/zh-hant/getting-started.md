---
title: 快速開始
description: 使用 Docker Compose 部署 Mion 並設定必要的環境變數。
section: Guide
order: 2
---

Mion 提供支援 `linux/amd64` 與 `linux/arm64` 的多架構 Docker 映像檔，適用於一般伺服器、Apple Silicon Mac 與 Raspberry Pi 5。

## 使用 Docker Compose 啟動

```bash
git clone https://github.com/rmc8/Mion.git
cd Mion
docker compose up --build
```

## 必填環境變數

- `APP_KEY`：`base64:...` 格式的 32 位元組隨機金鑰。
- `TZ`：時區（例如 `UTC` 或 `Asia/Tokyo`）。

## 儲存權限

若資料庫與媒體目錄使用綁定掛載（bind mount），請確保 UID/GID `1000:1000` 具備寫入權限。

## 內建定期維護

`mion-server` 內建定期維護排程器（`POLL_INTERVAL_SECONDS`，最小 `60` 秒），無需外部 cron 即可自動執行 RSS 更新、自動下載與空間清理。
