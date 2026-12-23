---
title: Документация
description: Руководства, настройка и примечания к выпуску Mion — self-hosted подкаст-сервера.
section: Guide
order: 1
---

Mion — это self-hosted подкаст-сервер и веб-плеер на базе Rust, SvelteKit и Docker.

## С чего начать

- **Начало работы**: Запуск Mion через Docker Compose, настройка `APP_KEY` и `TZ` и проверка первого старта.
- **Примечания к выпуску**: Изменения от `v0.1.10` до `v0.1.0`.

## Архитектура

- `backend/`: API-сервер на Rust с SQLite (опционально Postgres), синхронизацией RSS, OIDC/MFA, S3-совместимым хранилищем, транскрибацией, полнотекстовым поиском, gPodder API v2 и встроенным MCP-сервером.
- `web/`: Статическая SPA на SvelteKit с офлайн-режимом (Service Worker), темами и 20 языками.
- `docker/`: Мультиархитектурные образы (`linux/amd64`, `linux/arm64`) в GHCR.
