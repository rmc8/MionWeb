---
title: Documentation
description: Guides, configuration et notes de version pour Mion, un serveur de podcast auto-hébergé.
section: Guide
order: 1
---

Mion est un serveur de podcast et lecteur web auto-hébergé conçu avec Rust, SvelteKit et Docker.

## Par où commencer

- **Démarrage**: Déployez Mion avec Docker Compose, configurez `APP_KEY` et `TZ`, puis vérifiez le premier lancement.
- **Notes de version**: Consultez les nouveautés et correctifs de `v0.1.13` à `v0.1.0`.

## Architecture

- `backend/`: Serveur API Rust avec SQLite (option Postgres), synchronisation RSS, OIDC/MFA, stockage compatible S3, transcription, recherche plein texte, gPodder API v2 et serveur MCP intégré.
- `web/`: SPA SvelteKit statique avec Service Worker hors ligne, thèmes et 20 langues.
- `docker/`: Images multi-arch (`linux/amd64`, `linux/arm64`) sur GHCR.
