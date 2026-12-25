---
title: Documentation
description: Guides, configuration, and release notes for Mion, a self-hosted podcast server.
section: Guide
order: 1
---

Mion is a self-hosted podcast server and web player built with Rust, SvelteKit, and Docker.

## Where to start

- **Getting started**: Deploy Mion with Docker Compose, configure `APP_KEY` and `TZ`, and verify your first boot.
- **Release notes**: Review notable features, fixes, and improvements across versions (`v0.1.13` to `v0.1.0`).

## Architecture overview

- `backend/`: Rust API server, SQLite storage (optional Postgres feature), RSS sync, OIDC/MFA, S3-compatible media storage, transcription, full-text search, gPodder API v2, and built-in MCP server.
- `web/`: Static SvelteKit SPA with offline Service Worker support, themes, and 20-language i18n.
- `docker/`: Multi-arch `linux/amd64` and `linux/arm64` container images published to GHCR.
