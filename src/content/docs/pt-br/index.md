---
title: Documentação
description: Guias, configuração e notas da versão do Mion, um servidor de podcast auto-hospedado.
section: Guide
order: 1
---

Mion é um servidor de podcast e player web auto-hospedado construído com Rust, SvelteKit e Docker.

## Por onde começar

- **Primeiros passos**: Suba o Mion com Docker Compose, configure `APP_KEY` e `TZ` e verifique a primeira inicialização.
- **Notas da versão**: Veja as mudanças de `v0.1.13` até `v0.1.0`.

## Arquitetura

- `backend/`: Servidor API em Rust com SQLite (opção Postgres), sincronização RSS, OIDC/MFA, armazenamento compatível com S3, transcrição, busca em texto completo, gPodder API v2 e servidor MCP integrado.
- `web/`: SPA estática em SvelteKit com Service Worker offline, temas e 20 idiomas.
- `docker/`: Imagens multi-arch (`linux/amd64`, `linux/arm64`) no GHCR.
