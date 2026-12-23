---
title: Desarrollo
description: Ejecuta Mion en local, revisa la estructura del repositorio y ejecuta pruebas y comprobaciones de CI.
section: Development
order: 6
---

## Estructura del repositorio

- `backend/`: Servidor API en Rust (`laravel-rust`), migraciones de base de datos, pruebas y `openapi.json`.
- `web/`: SPA de SvelteKit (pnpm, Tailwind CSS, shadcn-svelte).
- `docker/`: `Dockerfile` y `Dockerfile.prebuilt` multi-etapa para las versiones de GHCR.
- `mopidy-mion/`: Plugin de extensión para Mopidy.
- `scripts/`: Scripts utilitarios como pruebas de carga.

## Desarrollo local

```bash
# Backend
cd backend && cargo run

# Frontend (Web)
cd web && pnpm install && pnpm dev
```

## Pruebas y CI

GitHub Actions ejecuta:

- Comprobaciones e integración del backend (`cargo check`, `cargo test`)
- Prueba de actualización de migraciones (`scripts/test-migration-upgrade.sh`), que migra hacia delante un esquema SQLite antiguo simulado
- Comprobación de tipos, pruebas unitarias, compilación de producción del frontend web, cobertura de rutas OpenAPI (`pnpm openapi:check`) y generación del esquema (`pnpm openapi:gen`)
- Compilaciones de imágenes Docker multiarquitectura (`linux/amd64`, `linux/arm64`) y pruebas de humo del contenedor contra `/api/v1/setup/status`
