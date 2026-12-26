---
title: 快速開始
description: 使用 Docker Compose 部署 Mion 並設定必要的環境變數。
section: Guide
order: 2
---

Mion 提供支援 `linux/amd64` 與 `linux/arm64` 的多架構 Docker 映像檔，適用於一般伺服器、Apple Silicon Mac 與 Raspberry Pi 5。

## 使用 Docker 啟動

可直接執行預先建置映像檔：

```bash
docker run -d --name mion -p 8000:8000 \
  -v mion-db:/app/data/db -v mion-media:/app/data/media \
  ghcr.io/rmc8/mion:latest
```

開啟 `http://localhost:8000` 並建立第一位管理員帳號。`APP_KEY` 會在首次啟動時自動產生並儲存於 `/app/data/db/app_key`；傳入 `-e APP_KEY=base64:...` 可使用自己的金鑰。可透過 `-p <port>:8000` 或 `.env` 中的 `MION_PORT` 變更主機連接埠。

### 從原始碼建置

```bash
git clone https://github.com/rmc8/Mion.git
cd Mion
docker compose up --build
```

## 主要環境變數

- `APP_KEY`：`base64:...` 格式的 32 位元組隨機金鑰。未設定時首次啟動自動產生並儲存於 `<DATA_DIR>/db/app_key`。
- `TZ`：時區（例如 `UTC` 或 `Asia/Tokyo`）。

## 儲存權限

若資料庫與媒體目錄使用綁定掛載（bind mount），請確保 UID/GID `1000:1000` 具備寫入權限。

## 內建定期維護

`mion-server` 內建定期維護排程器（`POLL_INTERVAL_SECONDS`，最小 `60` 秒），無需外部 cron 即可自動執行 RSS 更新、自動下載與空間清理。
