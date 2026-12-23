---
title: 开发
description: 在本地运行 Mion，了解仓库结构，并运行测试与 CI 检查。
section: Development
order: 6
---

## 仓库结构

- `backend/`：Rust API 服务器（`laravel-rust`）、数据库迁移、测试与 `openapi.json`。
- `web/`：SvelteKit SPA（pnpm、Tailwind CSS、shadcn-svelte）。
- `docker/`：用于 GHCR 发布的多阶段 `Dockerfile` 与 `Dockerfile.prebuilt`。
- `mopidy-mion/`：Mopidy 扩展插件。
- `scripts/`：负载测试等实用脚本。

## 本地开发

```bash
# Backend
cd backend && cargo run

# Frontend (Web)
cd web && pnpm install && pnpm dev
```

## 测试与 CI

GitHub Actions 运行以下内容：

- 后端检查与集成测试（`cargo check`、`cargo test`）
- 迁移升级测试（`scripts/test-migration-upgrade.sh`），验证旧 SQLite 架构向前迁移
- Web 类型检查、单元测试、生产构建、OpenAPI 路由覆盖检查（`pnpm openapi:check`）与架构生成（`pnpm openapi:gen`）
- 多架构 Docker 镜像构建（`linux/amd64`、`linux/arm64`）以及针对 `/api/v1/setup/status` 的容器冒烟测试
