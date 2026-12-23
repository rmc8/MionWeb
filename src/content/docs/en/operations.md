---
title: Operations
description: Maintenance scheduler, database migrations, backups, security notes, and troubleshooting.
section: Operations
order: 5
---

Mion is designed to be low-maintenance when self-hosted in Docker. Both runtime images define a `HEALTHCHECK` that polls `/up` every 30 seconds.

## Built-in maintenance scheduler

`mion-server` runs periodic maintenance inside the main process (`POLL_INTERVAL_SECONDS`, minimum `60` seconds). It handles:

- RSS feed refreshes
- Automatic episode downloads
- Automatic queueing of new episodes according to each podcast's auto-queue setting
- Web Push notifications for new episodes to subscribers and followed hosts
- Storage cleanup policies

No external cron job is required.

## Database & migrations

- Default backend: SQLite in WAL mode (`/app/data/db/mion.sqlite`).
- Optional feature flag: `postgres` for PostgreSQL deployments.
- Docker entrypoints run pending migrations automatically before starting the server.
- Downgrade note: v0.1.10 migration `0001_01_01_000033` merges `abs_bookmarks` into `episode_bookmarks` and drops the legacy table. If you downgrade to v0.1.9 or earlier after upgrading, Audiobookshelf bookmark endpoints stop working.

## Backups

Mion writes one consistent SQLite snapshot per day with `VACUUM INTO` and keeps the newest 7 under `<DB directory>/backups/mion-YYYYMMDD.sqlite`. You can also download a snapshot from the admin API (`GET /api/v1/system/backup`) or copy the database while the container is stopped. Save the media directory and `server_settings.json` separately.

## Reverse proxy & Host header

When proxying Mion internally (for example from another container), ensure the `Host` header matches your configured domain if required by your deployment, and forward `/api/v1/...` requests cleanly. If `PROXY_AUTH_ENABLED=true`, expose Mion only through a trusted reverse proxy that overwrites or strips the configured identity header and blocks direct client access.

## Troubleshooting

- **Missing `APP_KEY` warning**: Set `APP_KEY` to a base64-encoded 32-byte random key before exposing the server.
- **Bind mount permission errors**: Ensure mounted host directories are writable by UID/GID `1000:1000`.
- **Internal Qdrant/Ollama unreachable**: Set `ALLOW_PRIVATE_URLS=true` when pointing to loopback or LAN endpoints.
