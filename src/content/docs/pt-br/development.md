---
title: Desenvolvimento
description: Execute o Mion localmente, conheça a estrutura do repositório e execute testes e verificações de CI.
section: Development
order: 6
---

## Estrutura do repositório

- `backend/`: Servidor API em Rust (`laravel-rust`), migrações de banco de dados, testes e `openapi.json`.
- `web/`: SPA em SvelteKit (pnpm, Tailwind CSS, shadcn-svelte).
- `docker/`: `Dockerfile` multi-stage e `Dockerfile.prebuilt` para releases no GHCR.
- `mopidy-mion/`: Plugin de extensão para Mopidy.
- `scripts/`: Scripts utilitários, como testes de carga.

## Desenvolvimento local

```bash
# Backend
cd backend && cargo run

# Frontend (Web)
cd web && pnpm install && pnpm dev
```

## Testes e CI

O GitHub Actions executa:

- Verificações e testes de integração do backend (`cargo check`, `cargo test`)
- Teste de atualização de migrações (`scripts/test-migration-upgrade.sh`), que migra para frente um esquema SQLite antigo simulado
- Verificação de tipos, testes unitários, build de produção do frontend web, cobertura de rotas OpenAPI (`pnpm openapi:check`) e geração do esquema (`pnpm openapi:gen`)
- Builds de imagens Docker multi-arch (`linux/amd64`, `linux/arm64`) e smoke tests de contêiner em `/api/v1/setup/status`
