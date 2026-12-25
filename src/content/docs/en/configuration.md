---
title: Configuration
description: Configure environment variables, OIDC/MFA authentication, S3-compatible storage, transcription, and semantic search.
section: Guide
order: 3
---

Most Mion behavior is controlled via environment variables and in-app server settings.

## Core environment variables

- `APP_KEY`: Random 32-byte key in `base64:...` format (required in production). Also encrypts stored server secrets (API keys, VAPID private key, webhook secret, and SMTP password) with `enc:v1:` Encrypt-then-MAC; legacy plaintext values remain readable.
- `TZ`: Timezone identifier (for example `UTC` or `Asia/Tokyo`).
- `SERVER_HOST`: Bind address (default `0.0.0.0` in Docker images).
- `SERVER_PORT`: Listen port (default `8000` in Docker images).
- `APP_URL`: Public base URL of the instance (for example `https://mion.example.com`).
- `DATABASE_URL`: SQLite connection string (default inside Docker points to `/app/data/db/mion.sqlite`).
- `POLL_INTERVAL_SECONDS`: Fallback interval for the built-in maintenance scheduler (minimum `60`). Normally `refresh_interval_minutes` (15–1440 min) from Settings takes effect without restart; this env var is used when it is `0`.
- `MAX_PARALLEL_DOWNLOADS`: Maximum concurrent episode downloads (default `2`). Additional downloads wait for a slot, and a download is rejected with `507 INSUFFICIENT_STORAGE` when free disk space is insufficient.

## Security & URL fetching

- `ALLOW_PRIVATE_URLS`: Set to `true` only if you need to reach loopback/private services (such as local Ollama or Qdrant). Outbound HTTP clients otherwise block private and reserved IP ranges to prevent SSRF.

## Authentication (OIDC & MFA)

- OIDC SSO (Authorization Code + PKCE S256), verifying ID token signatures via JWKS with `iss` / `aud` / `exp` / `nonce` checks and binding accounts by `users.oidc_sub` (email-only matching to existing accounts is not used)
- TOTP two-factor authentication (with replay protection)
- Passkeys (WebAuthn ES256) for passwordless sign-in, managed in Settings → Security
- SMTP email password reset flow (`POST /api/v1/auth/password/forgot`, `POST /api/v1/auth/password/reset`) with a pure-Rust async client (`AUTH PLAIN`) and `POST /api/v1/settings/smtp/test`
- One-time API keys (scoped to user accounts, used by MCP / external tools)
- Optional reverse-proxy header authentication (`PROXY_AUTH_ENABLED=true`; header name via `PROXY_AUTH_HEADER`, default `x-forwarded-user`). Enable only behind a trusted proxy that removes client-supplied identity headers.

## Storage & media

Mion stores downloaded audio locally by default and supports S3-compatible object storage (via `object_store`) for offloading media files. Downloads require at least 16 MB of free space on the media volume and check the announced file size before writing. Configure storage cleanup policies in Settings to cap disk usage.

When a feed has no cover image, Mion looks for one on the podcast website (`apple-touch-icon`, JSON-LD logo, `og:image`, largest icon, then `/favicon.ico`) at most once per day per podcast, limited to the same host or public hosts; existing covers are kept when nothing is found.

## Browser push notifications

Browser push notifications use the Web Push API. On first use Mion generates a VAPID key pair and persists it in `server_settings.json`. Serve Mion over HTTPS (or access it via `localhost`) so browsers allow service-worker push subscriptions. Then enable notifications for each subscribed show and followed host in Settings → Notifications.

## Transcription & semantic search

Optional episode transcription enables full-text search across transcripts. You can switch search modes between **Hybrid**, **Semantic**, and **Keyword** in Settings, and trigger an embedding index rebuild when needed.
