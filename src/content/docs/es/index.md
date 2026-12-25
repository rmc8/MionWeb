---
title: Documentación
description: Guías, configuración y notas de lanzamiento de Mion, un servidor de pódcast autoalojado.
section: Guide
order: 1
---

Mion es un servidor de pódcast y reproductor web autoalojado construido con Rust, SvelteKit y Docker.

## Por dónde empezar

- **Primeros pasos**: Despliega Mion con Docker Compose, configura `APP_KEY` y `TZ` y verifica el primer arranque.
- **Notas de lanzamiento**: Revisa los cambios de `v0.1.13` a `v0.1.0`.

## Arquitectura

- `backend/`: Servidor API en Rust con SQLite (opción Postgres), sincronización RSS, OIDC/MFA, almacenamiento compatible con S3, transcripción, búsqueda de texto completo, gPodder API v2 y servidor MCP integrado.
- `web/`: SPA estática de SvelteKit con Service Worker sin conexión, temas y 20 idiomas.
- `docker/`: Imágenes multiarquitectura (`linux/amd64`, `linux/arm64`) en GHCR.
