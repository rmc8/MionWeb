---
title: Разработка
description: Запуск Mion локально, обзор структуры репозитория, тесты и проверки CI.
section: Development
order: 6
---

## Структура репозитория

- `backend/`: API-сервер на Rust (`laravel-rust`), миграции базы данных, тесты и `openapi.json`.
- `web/`: SPA на SvelteKit (pnpm, Tailwind CSS, shadcn-svelte).
- `docker/`: многоступенчатые `Dockerfile` и `Dockerfile.prebuilt` для релизов GHCR.
- `mopidy-mion/`: плагин-расширение Mopidy.
- `scripts/`: служебные скрипты, например нагрузочное тестирование.

## Локальная разработка

```bash
# Backend
cd backend && cargo run

# Frontend (Web)
cd web && pnpm install && pnpm dev
```

## Тесты и CI

GitHub Actions запускает:

- Проверки бэкенда и интеграционные тесты (`cargo check`, `cargo test`)
- Тест обновления миграций (`scripts/test-migration-upgrade.sh`), мигрирующий вперёд смоделированную старую схему SQLite
- Проверку типов, юнит-тесты, production-сборку веб-интерфейса, покрытие маршрутов OpenAPI (`pnpm openapi:check`) и генерацию схемы (`pnpm openapi:gen`)
- Сборку мультиархитектурных Docker-образов (`linux/amd64`, `linux/arm64`) и smoke-тесты контейнеров по `/api/v1/setup/status`
