---
title: 文档
description: 自托管播客服务器 Mion 的指南、配置说明与发行说明。
section: Guide
order: 1
---

Mion 是基于 Rust、SvelteKit 和 Docker 构建的自托管播客服务器与网页播放器。

## 从这里开始

- **快速开始**：使用 Docker Compose 启动 Mion，配置 `APP_KEY` 与 `TZ`，并验证首次启动。
- **发行说明**：查看 `v0.1.13` 至 `v0.1.0` 的主要变更。

## 架构概览

- `backend/`：Rust API 服务器，包含 SQLite（可选 Postgres）、RSS 同步、OIDC/MFA、S3 兼容存储、转录与全文搜索、gPodder API v2 以及内置 MCP 服务器。
- `web/`：静态 SvelteKit SPA，支持离线 Service Worker、主题切换和 20 种界面语言。
- `docker/`：发布在 GHCR 上的 `linux/amd64` 与 `linux/arm64` 多架构镜像。
