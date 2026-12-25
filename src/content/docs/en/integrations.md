---
title: Integrations
description: Connect Mion with gPodder clients, MCP AI agents, Mopidy, OpenAPI tools, and webhooks.
section: Guide
order: 4
---

Mion exposes several standard interfaces so you can listen, automate, and query your library from outside the web UI.

## gPodder API v2

Sync subscriptions, playback positions, and devices with gPodder-compatible podcast clients. Basic auth endpoints are rate-limited with timing equalization for unknown accounts.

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

## Bidirectional sync API

MionMobile and other sync clients can use `GET /api/v1/listening-events`, `POST /api/v1/listening-events` (with `client_event_id` deduplication), and `GET /api/v1/progress` (including `server_time_ms` for clock-skew compensation).

## Webhooks

Configure outbound webhooks in Settings to receive notifications on events such as new episodes, feed errors, or `download_failed`, with a built-in test button, optional HMAC-SHA256 signing (`X-Mion-Timestamp` / `X-Mion-Signature`), custom `webhook_payload_template`, and multi-target `apprise_urls` delivery.
