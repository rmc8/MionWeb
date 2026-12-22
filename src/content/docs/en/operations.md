---
title: Operations
description: Maintenance scheduler, database migrations, backups, security notes, and troubleshooting.
section: Operations
order: 5
---

Mion is designed to be low-maintenance when self-hosted in Docker.

## Built-in maintenance scheduler

`mion-server` runs periodic maintenance inside the main process (`POLL_INTERVAL_SECONDS`, minimum `60` seconds). It handles:

- RSS feed refreshes
- Automatic episode downloads
- Storage cleanup policies

No external cron job is required.

## Database & migrations

- Default backend: SQLite in WAL mode (`/app/data/db/mion.sqlite`).
- Optional feature flag: `postgres` for PostgreSQL deployments.
- Docker entrypoints run pending migrations automatically before starting the server.

## Backups

Back up the SQLite database (using SQLite's online backup API or while the container is stopped) along with your media directory and `server_settings.json`.

## Reverse proxy & Host header

When proxying Mion internally (for example from another container), ensure the `Host` header matches your configured domain if required by your deployment, and forward `/api/v1/...` requests cleanly.

## Troubleshooting

- **Missing `APP_KEY` warning**: Set `APP_KEY` to a base64-encoded 32-byte random key before exposing the server.
- **Bind mount permission errors**: Ensure mounted host directories are writable by UID/GID `1000:1000`.
- **Internal Qdrant/Ollama unreachable**: Set `ALLOW_PRIVATE_URLS=true` when pointing to loopback or LAN endpoints.
