---
title: Entwicklung
description: Mion lokal ausführen, Repository-Aufbau ansehen sowie Tests und CI-Prüfungen durchführen.
section: Development
order: 6
---

## Repository-Aufbau

- `backend/`: Rust-API-Server (`laravel-rust`), Datenbankmigrationen, Tests und `openapi.json`.
- `web/`: SvelteKit-SPA (pnpm, Tailwind CSS, shadcn-svelte).
- `docker/`: Mehrstufiges `Dockerfile` und `Dockerfile.prebuilt` für GHCR-Releases.
- `mopidy-mion/`: Mopidy-Erweiterungs-Plugin.
- `scripts/`: Hilfsskripte wie Lasttests.

## Lokale Entwicklung

```bash
# Backend
cd backend && cargo run

# Frontend (Web)
cd web && pnpm install && pnpm dev
```

## Tests & CI

GitHub Actions führt aus:

- Backend-Prüfungen und Integrationstests (`cargo check`, `cargo test`)
- Migrationstest (`scripts/test-migration-upgrade.sh`), der ein simuliertes älteres SQLite-Schema vorwärts migriert
- Web-Typprüfung, Unit-Tests, Produktions-Build, OpenAPI-Routenabdeckung (`pnpm openapi:check`) und Schema-Generierung (`pnpm openapi:gen`)
- Multi-Arch-Docker-Image-Builds (`linux/amd64`, `linux/arm64`) und Container-Smoke-Tests gegen `/api/v1/setup/status`
