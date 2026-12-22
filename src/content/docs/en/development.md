---
title: Development
description: Run Mion locally, inspect repository layout, and run tests and CI checks.
section: Development
order: 6
---

## Repository layout

- `backend/`: Rust API server (`laravel-rust`), database migrations, tests, and `openapi.json`.
- `web/`: SvelteKit SPA (pnpm, Tailwind CSS, shadcn-svelte).
- `docker/`: Multi-stage `Dockerfile` and `Dockerfile.prebuilt` for GHCR releases.
- `mopidy-mion/`: Mopidy extension plugin.
- `scripts/`: Utility scripts such as load testing.

## Local development

```bash
# Backend
cd backend && cargo run

# Frontend (Web)
cd web && pnpm install && pnpm dev
```

## Tests & CI

GitHub Actions runs:

- Backend checks and integration tests (`cargo check`, `cargo test`)
- Web type-checking, unit tests, and production build
- Multi-arch Docker image builds (`linux/amd64`, `linux/arm64`) and container smoke tests against `/api/v1/setup/status`
