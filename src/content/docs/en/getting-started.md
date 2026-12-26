---
title: Getting started
description: Deploy Mion with Docker Compose and configure required environment variables.
section: Guide
order: 2
---

Mion ships with multi-arch Docker images (`linux/amd64` and `linux/arm64`) that run on standard servers, Apple Silicon Macs, and Raspberry Pi 5.

## Quick start with Docker

Run the prebuilt image directly:

```bash
docker run -d --name mion -p 8000:8000 \
  -v mion-db:/app/data/db -v mion-media:/app/data/media \
  ghcr.io/rmc8/mion:latest
```

Open `http://localhost:8000` and create the first admin account. `APP_KEY` is generated automatically on first start and saved at `/app/data/db/app_key`; pass `-e APP_KEY=base64:...` to supply your own. To change the host port, use `-p <port>:8000` or set `MION_PORT` in `.env`.

### Build from source

```bash
git clone https://github.com/rmc8/Mion.git
cd Mion
docker compose up --build
```

## Main environment variables

- `APP_KEY`: Random 32-byte key in `base64:...` format. Generated automatically and persisted at `<DATA_DIR>/db/app_key` when unset.
- `TZ`: Timezone identifier (for example `UTC` or `Asia/Tokyo`).

## Storage permissions

If you use bind mounts for the database and media directories, make sure they are writable by UID/GID `1000:1000`.

## Background maintenance

`mion-server` includes a built-in periodic maintenance scheduler (`POLL_INTERVAL_SECONDS`, minimum `60` seconds). RSS refreshes, auto-downloads, and storage cleanup run automatically without an external cron job.
