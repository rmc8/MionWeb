---
title: 開發
description: 在本機執行 Mion、檢視儲存庫結構，並執行測試與 CI 檢查。
section: Development
order: 6
---

## 儲存庫結構

- `backend/`：Rust API 伺服器（`laravel-rust`）、資料庫遷移、測試與 `openapi.json`。
- `web/`：SvelteKit SPA（pnpm、Tailwind CSS、shadcn-svelte）。
- `docker/`：用於 GHCR 發行的多階段 `Dockerfile` 與 `Dockerfile.prebuilt`。
- `mopidy-mion/`：Mopidy 擴充外掛。
- `scripts/`：載入測試等工具腳本。

## 本機開發

```bash
# Backend
cd backend && cargo run

# Frontend (Web)
cd web && pnpm install && pnpm dev
```

## 測試與 CI

GitHub Actions 執行：

- 後端檢查與整合測試（`cargo check`、`cargo test`）
- 遷移升級測試（`scripts/test-migration-upgrade.sh`），驗證舊 SQLite 結構往前遷移
- Web 型別檢查、單元測試、生產建置、OpenAPI 路由涵蓋檢查（`pnpm openapi:check`）與結構生成（`pnpm openapi:gen`）
- 多架構 Docker 映像檔建置（`linux/amd64`、`linux/arm64`）與針對 `/api/v1/setup/status` 的容器冒煙測試
