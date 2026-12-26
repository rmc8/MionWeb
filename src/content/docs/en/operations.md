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
- yt-dlp re-downloads of stale YouTube media and SponsorBlock refreshes (`YTDLP_REDOWNLOAD_DAYS`), plus retries (`YTDLP_RETRY_MAX`) with one failure digest webhook per cycle

RSS refreshes use adaptive per-podcast intervals (`podcasts.fetch_interval_seconds`, 1–24 hours from recent publish cadence). The scheduler skips feeds whose `next_fetch_at` is in the future, and opening a podcast page refreshes feeds last fetched more than an hour ago (`refreshing` in the response).

No external cron job is required.

## Database & migrations

- Default backend: SQLite in WAL mode (`/app/data/db/mion.sqlite`).
- Optional feature flag: `postgres` for PostgreSQL deployments.
- Docker entrypoints run pending migrations automatically before starting the server.
- v0.2.1 adds `api_keys.expires_at` (`0001_01_01_000047`).
- v0.2.0 adds `download_events`, `episode_skip_segments`, and `skip_segment_reports` (`0001_01_01_000040`), `episode_summaries` (`0001_01_01_000041`), podcast feed filter columns (`0001_01_01_000042`), `stash_items` (`0001_01_01_000043`), `podcasts.youtube_single_video_id` (`0001_01_01_000044`), gPodder sync tables and `progress_update_receipts` (`0001_01_01_000045`), and `pairing_codes` with API key scopes (`0001_01_01_000046`).
- v0.1.14 adds `push_preferences` and `push_notifications` (`0001_01_01_000039`).
- v0.1.13 adds `listening_events.client_event_id` (`0001_01_01_000037`) and the `password_reset_tokens` and `passkey_credentials` tables (`0001_01_01_000038`).
- v0.1.11 adds a unique `users.oidc_sub` (`0001_01_01_000035`) and `podcasts.fetch_interval_seconds` (`0001_01_01_000036`); existing OIDC accounts without an `oidc_sub` are not linked by email.
- Downgrade note: v0.1.10 migration `0001_01_01_000033` merges `abs_bookmarks` into `episode_bookmarks` and drops the legacy table. If you downgrade to v0.1.9 or earlier after upgrading, Audiobookshelf bookmark endpoints stop working.

## Monitoring & feature status

`GET /metrics` exposes Prometheus exposition format metrics for instance health, podcast/YouTube sync counts, media usage, and database size. Admins can query `GET /api/v1/system/features` or inspect the Feature Status card in Settings.

## Backups

Mion writes one consistent SQLite snapshot per day with `VACUUM INTO` and keeps the newest 7 under `<DB directory>/backups/mion-YYYYMMDD.sqlite`. You can also download a snapshot from the admin API (`GET /api/v1/system/backup`) or copy the database while the container is stopped. Save the media directory and `server_settings.json` separately.

Restore a backup on a running server with the admin-only `POST /api/v1/system/backup/restore` endpoint, sending the raw SQLite file as the request body. Mion validates the SQLite header, runs `PRAGMA integrity_check`, checks required tables including the current mobile sync migration, snapshots the current database to `<DB directory>/backups/pre-restore-*.sqlite`, moves WAL/SHM sidecars with the old database, swaps in the upload, and reopens connections. Offline restore by replacing `mion.sqlite` with the container stopped is still supported. The restore endpoint accepts files up to the documented 512 MB limit, applies pending migrations to the swapped-in database after replacement, and restores the pre-restore snapshot if a migration fails.

## Reverse proxy & Host header

When proxying Mion internally (for example from another container), ensure the `Host` header matches your configured domain if required by your deployment, and forward `/api/v1/...` requests cleanly. If `PROXY_AUTH_ENABLED=true`, expose Mion only through a trusted reverse proxy that overwrites or strips the configured identity header and blocks direct client access.

## Troubleshooting

- **Missing `APP_KEY` warning**: When unset, Mion generates and persists an `APP_KEY` at `<DATA_DIR>/db/app_key`. Set a fixed base64-encoded 32-byte key and back it up if you need to control session and stored-secret encryption.
- **Bind mount permission errors**: Ensure mounted host directories are writable by UID/GID `1000:1000`.
- **Internal Qdrant/Ollama unreachable**: Set `ALLOW_PRIVATE_URLS=true` when pointing to loopback or LAN endpoints.
- **Playback failures**: Settings → Diagnostics shows server version, client info, and recent API, playback, and window errors with a copy action. The playback failure dialog classifies mixed-content, redirect/CORS/Referer, network, and decode errors and offers retry, download-and-play, and external-player actions.
- **Keyboard shortcuts**: Press `?` (or the header keyboard button) for playback, skip, bookmark (`B`), search (`/`), and help shortcuts.
