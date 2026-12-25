---
title: Dokumentation
description: Anleitungen, Konfiguration und Versionshinweise für Mion, einen selbst gehosteten Podcast-Server.
section: Guide
order: 1
---

Mion ist ein selbst gehosteter Podcast-Server und Web-Player auf Basis von Rust, SvelteKit und Docker.

## Erste Schritte

- **Erste Schritte**: Mion mit Docker Compose starten, `APP_KEY` und `TZ` setzen und den ersten Start prüfen.
- **Versionshinweise**: Änderungen von `v0.1.13` bis `v0.1.0`.

## Übersicht

- `backend/`: Rust-API-Server mit SQLite (optional Postgres), RSS-Sync, OIDC/MFA, S3-kompatiblem Speicher, Transkription, Volltextsuche, gPodder API v2 und integriertem MCP-Server.
- `web/`: Statische SvelteKit-SPA mit Offline-Service-Worker, Themes und 20 Sprachen.
- `docker/`: Multi-Arch-Images (`linux/amd64`, `linux/arm64`) auf GHCR.
