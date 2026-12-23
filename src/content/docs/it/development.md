---
title: Sviluppo
description: Esegui Mion in locale, esamina la struttura del repository ed esegui test e controlli CI.
section: Development
order: 6
---

## Struttura del repository

- `backend/`: Server API Rust (`laravel-rust`), migrazioni del database, test e `openapi.json`.
- `web/`: SPA SvelteKit (pnpm, Tailwind CSS, shadcn-svelte).
- `docker/`: `Dockerfile` multi-stage e `Dockerfile.prebuilt` per le release GHCR.
- `mopidy-mion/`: Plugin di estensione Mopidy.
- `scripts/`: Script di utilità come i test di carico.

## Sviluppo locale

```bash
# Backend
cd backend && cargo run

# Frontend (Web)
cd web && pnpm install && pnpm dev
```

## Test e CI

GitHub Actions esegue:

- Controlli backend e test di integrazione (`cargo check`, `cargo test`)
- Test di aggiornamento delle migrazioni (`scripts/test-migration-upgrade.sh`), che migra in avanti uno schema SQLite più vecchio simulato
- Type-checking web, test unitari, build di produzione, copertura delle route OpenAPI (`pnpm openapi:check`) e generazione dello schema (`pnpm openapi:gen`)
- Build di immagini Docker multi-arch (`linux/amd64`, `linux/arm64`) e smoke test dei container su `/api/v1/setup/status`
