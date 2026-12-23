---
title: Documentazione
description: Guide, configurazione e note di rilascio per Mion, un server podcast self-hosted.
section: Guide
order: 1
---

Mion è un server podcast e player web self-hosted realizzato con Rust, SvelteKit e Docker.

## Da dove iniziare

- **Guida introduttiva**: Avvia Mion con Docker Compose, imposta `APP_KEY` e `TZ` e verifica il primo avvio.
- **Note di rilascio**: Consulta le modifiche da `v0.1.10` a `v0.1.0`.

## Architettura

- `backend/`: Server API Rust con SQLite (opzione Postgres), sync RSS, OIDC/MFA, storage compatibile S3, trascrizione, ricerca full-text, gPodder API v2 e server MCP integrato.
- `web/`: SPA statica SvelteKit con supporto offline via Service Worker, temi e 20 lingue.
- `docker/`: Immagini multi-arch (`linux/amd64`, `linux/arm64`) su GHCR.
