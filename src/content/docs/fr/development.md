---
title: Développement
description: Exécutez Mion en local, inspectez la structure du dépôt et lancez les tests et les vérifications CI.
section: Development
order: 6
---

## Structure du dépôt

- `backend/`: Serveur API Rust (`laravel-rust`), migrations de base de données, tests et `openapi.json`.
- `web/`: SPA SvelteKit (pnpm, Tailwind CSS, shadcn-svelte).
- `docker/`: `Dockerfile` et `Dockerfile.prebuilt` multi-étapes pour les versions GHCR.
- `mopidy-mion/`: Plugin d’extension Mopidy.
- `scripts/`: Scripts utilitaires comme les tests de charge.

## Développement local

```bash
# Backend
cd backend && cargo run

# Frontend (Web)
cd web && pnpm install && pnpm dev
```

## Tests et CI

GitHub Actions exécute :

- Vérifications backend et tests d’intégration (`cargo check`, `cargo test`)
- Vérification de types, tests unitaires et build de production du Web
- Builds d’images Docker multi-arch (`linux/amd64`, `linux/arm64`) et tests de fumée des conteneurs sur `/api/v1/setup/status`
