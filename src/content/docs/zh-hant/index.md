---
title: 文件
description: 自架播客伺服器 Mion 的指南、設定說明與發行說明。
section: Guide
order: 1
---

Mion 是以 Rust、SvelteKit 和 Docker 建構的自架播客伺服器與網頁播放器。

## 從這裡開始

- **快速開始**：使用 Docker Compose 啟動 Mion，設定 `APP_KEY` 與 `TZ`，並確認首次啟動。
- **發行說明**：檢視 `v0.1.10` 至 `v0.1.0` 的主要變更。

## 架構概覽

- `backend/`：Rust API 伺服器，包含 SQLite（可選 Postgres）、RSS 同步、OIDC/MFA、S3 相容儲存、轉錄與全文搜尋、gPodder API v2 以及內建 MCP 伺服器。
- `web/`：靜態 SvelteKit SPA，支援離線 Service Worker、主題切換與 20 種介面語言。
- `docker/`：發佈於 GHCR 的 `linux/amd64` 與 `linux/arm64` 多架構映像檔。
