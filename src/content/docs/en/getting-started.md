---
title: Getting started
description: Deploy Mion with Docker Compose and configure required environment variables.
section: Guide
order: 2
---

Mion ships with multi-arch Docker images (`linux/amd64` and `linux/arm64`) that run on standard servers, Apple Silicon Macs, and Raspberry Pi 5.

## Quick start with Docker Compose

```bash
git clone https://github.com/rmc8/Mion.git
cd Mion
docker compose up --build
```

## Required environment variables

- `APP_KEY`: Random 32-byte key in `base64:...` format.
- `TZ`: Timezone identifier (for example `UTC` or `Asia/Tokyo`).

## Storage permissions

If you use bind mounts for the database and media directories, make sure they are writable by UID/GID `1000:1000`.

## Background maintenance

`mion-server` includes a built-in periodic maintenance scheduler (`POLL_INTERVAL_SECONDS`, minimum `60` seconds). RSS refreshes, auto-downloads, and storage cleanup run automatically without an external cron job.
