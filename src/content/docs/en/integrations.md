---
title: Integrations
description: Connect Mion with gPodder clients, MCP AI agents, Mopidy, OpenAPI tools, and webhooks.
section: Guide
order: 4
---

Mion exposes several standard interfaces so you can listen, automate, and query your library from outside the web UI.

## gPodder API v2

Sync subscriptions, playback positions, devices, settings, favorites, chapters, lists, and combined device updates with gPodder-compatible podcast clients, including AntennaPod and Kasts. Basic auth endpoints are rate-limited with timing equalization for unknown accounts. Favorites support idempotent removal via `DELETE /api/2/favorites/{username}`, devices report `last_sync_at`, and Nextcloud gPodder Sync clients can use the aliases under `/index.php/apps/gpoddersync/...`.

## Built-in MCP server

Mion includes a built-in Model Context Protocol (MCP) server endpoint. Using a personal API key, AI clients can:

- List podcasts, episodes, playlists, and the playback queue
- Search transcripts and run semantic search
- Inspect listening stats and manage queue/favorites
- Manage episode bookmarks, playlists (`update_playlist`, `reorder_playlist`), smart playlists (`list_smart_playlists`, `update_smart_playlist`, `delete_smart_playlist`), played state, and inbox archiving
- Manage followed hosts (`list_hosts`, `list_host_suggestions`, `follow_host`, `unfollow_host`), force feed refreshes with `refresh_podcast` (`force`), and read Podcasting 2.0 `persons` from `list_podcasts` and `get_episode`

## Mopidy plugin (`mopidy-mion/`)

Browse Mion podcasts, queue, playlists, and library search directly from Mopidy, including creating, editing, deleting, and reordering playlists. Each track resolves a fresh player stream URL via `GET /api/v1/episodes/{id}/stream-url`, and playback progress is reported back to Mion on track change, pause, and stop.

## Audiobookshelf-compatible API

Point Audiobookshelf-compatible clients at `https://<host>/abs`. Login (including TOTP MFA codes), libraries, personalized shelves, items, search, covers, download/play with Range support, progress, bookmarks, collections, playlist CRUD, series listing/detail, and upload are available. Bookmark endpoints share `episode_bookmarks` with Mion's native bookmarks.

## OpenAPI specification

An OpenAPI spec is bundled with the backend (`backend/openapi.json`) for building custom scripts, clients, or dashboards against `/api/v1/...`. The web UI uses an `openapi-fetch` typed client generated from this spec, and `pnpm openapi:check` verifies that every backend route is documented.

## Public episode share links

`POST /api/v1/episodes/{id}/shares` creates a public link at `/share/{token}`. Links do not expire by default; pass `expires_in_seconds` (60 to 2592000) to set an expiry. Public metadata returns `expires_at: null` for links without expiry.

## Episode bookmarks

`GET /api/v1/bookmarks` lists bookmarks across episodes. `/api/v1/episodes/{id}/bookmarks` supports listing, creating, updating notes, and deleting bookmarks for an episode. `POST /api/v1/bookmarks/import` imports bookmarks from JSON exported on the `/bookmarks` page, matching episodes by GUID or ID.

## Podcast Index trending

With Podcast Index credentials configured, `GET /api/v1/podcasts/podcastindex/trending` returns trending podcasts; `lang`, `cat`, and `limit` are optional. Discover includes a Trending tab.

## HTTPS feed upgrades

`GET /api/v1/podcasts/https-upgrades` lists subscribed HTTP feeds whose HTTPS counterpart serves a valid feed (results are cached for a day). `POST /api/v1/podcasts/{id}/upgrade-url` switches a podcast to it. Discover previews include `https_url` suggestions, and the Podcasts list offers an HTTPS switch action.

## External player handoff

`POST /api/v1/episodes/{id}/external-url` returns a signed media URL valid for one hour. `GET /api/v1/external/media/{episode_id}?token=...` streams the episode with Range support without an API key; the token is scoped to the user and episode. Episode menus and pages offer "Open in external player". YouTube episodes are excluded.

## Mobile pairing (MionMobile)

Creating an API key in Settings shows the server URL and a QR code encoding `mion://pair?url=...&api_key=...` for MionMobile to scan. The server URL uses the current origin and `BASE_PATH`.

Mion 0.2.0 adds one-time pairing codes: `POST /api/v1/pairing/codes` issues a 10-minute single-use code (shown alongside the direct key for older MionMobile builds), and unauthenticated, rate-limited `POST /api/v1/pairing/exchange` trades it for a `mobile`-scoped API key. `POST /api/v1/api-keys` accepts an explicit `scope` (`full` or `mobile`); mobile-scoped keys act as regular users even when the account is admin or manager and cannot manage API keys. Rotate keys with `POST /api/v1/auth/api-key/rotate` (current key) or `POST /api/v1/api-keys/{id}/rotate`. `GET /api/v1/version` returns `api_version` and a `capabilities` object so clients do not need to parse version strings. API keys accept an optional lifetime via `expires_in_days` (1–3650; `0` or omitted = unlimited), the key list includes `expires_at`, expired keys are rejected for API, downloaded-feed, and gPodder authentication, rotation keeps the remaining lifetime, and revoked keys disappear from `GET /api/v1/api-keys` and the web list after 24 hours. OIDC sign-in rotates the existing `SSO: <provider>` key instead of creating a new one on each login.

## Bidirectional sync API

MionMobile and other sync clients can use `GET /api/v1/listening-events`, `POST /api/v1/listening-events` (with `client_event_id` deduplication), and `GET /api/v1/progress` (including `server_time_ms` for clock-skew compensation). Progress updates accept an idempotency key via `update_id` (aliases `id`, `client_event_id`) and return the stored result with `duplicate: true` on retries. `GET /api/v1/sync/events` streams SSE events with event IDs and replays missed events from an in-memory buffer when reconnecting with `Last-Event-ID` or `?last_event_id=`. Playback progress timestamps sent in seconds by older mobile builds are normalized to milliseconds.

Downloaded RSS feeds support `?podcast_id=` and `?tag_id=` filters in addition to the token endpoint.

## Media proxy, transcoding, and processing

`/media/episodes/{id}` proxies un-downloaded episode audio with `Range` / `HEAD` / `If-Range` passthrough, SSRF/DNS filtering, redirect validation, timeouts, and an optional `MEDIA_PROXY_REFERER`; `MEDIA_PROXY_ENABLED=false` restores the legacy 302 redirect. With `AUDIO_TRANSCODE_ENABLED=true`, `?quality=smooth|standard|high` and `?pos=` trigger cached ffmpeg transcodes (`transcode/<episode_id>/...`), and `GET /api/v1/media/capabilities` reports availability. The web player routes all streamed episodes through `/media/episodes/{id}` so proxy delivery and Voice Boost work without cross-origin restrictions.

Per-podcast processing is configured with `PATCH /api/v1/podcasts/{id}/processing` (`processing_mode`, `processed_feed_only`, `skip_segments_enabled`, and `include_title_regex` / `include_description_regex` / `min_age_days` / `max_age_days` filters). Learned skip segments are managed through `POST /api/v1/episodes/{id}/skip-segments/detect`, `POST /api/v1/episodes/{id}/skip-segments/{segment_id}/report` (disabled by two distinct users or one admin), and `GET /api/v1/episodes/{id}/skip-segments`, which merges chapters, SponsorBlock, and learned segments. `GET` / `POST /api/v1/episodes/{id}/summary` returns extractive or LLM episode summaries. `POST /api/v1/episodes/{id}/cut` generates a cached ad-free MP3 from active skip segments.

## yt-dlp sources, Apple Podcasts, and stash

With `YTDLP_ENABLED=true`, YouTube episodes download as audio, single-video YouTube URLs create one-episode subscriptions, `POST /api/v1/podcasts/{id}/youtube/backfill?limit=` adds older channel or playlist videos, and Twitch and Dailymotion channel URLs normalize to `/videos` yt-dlp sources. Apple Podcasts show URLs (`podcasts.apple.com/.../id...`) resolve through the iTunes lookup via `ITUNES_API_URL`. Stash ("listen later") uses `stash_items` and `/api/v1/stash` CRUD/retry endpoints, supports direct audio URLs or yt-dlp pages, and appears in personal downloaded feeds.

## Download jobs & analytics

`POST /api/v1/jobs/{id}/cancel` cancels a running download job, `DELETE /api/v1/jobs` clears finished jobs, and job updates are published over the SSE sync stream as `jobs` events. `download_events` records completed and failed downloads, and `GET /api/v1/stats/downloads` aggregates by day, podcast, client, and feed; the Stats page shows download history.

## Webhooks

Configure outbound webhooks in Settings to receive notifications on events such as new episodes, feed errors, or `download_failed`, with a built-in test button, optional HMAC-SHA256 signing (`X-Mion-Timestamp` / `X-Mion-Signature`), custom `webhook_payload_template`, and multi-target `apprise_urls` delivery.
