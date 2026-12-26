---
title: Erste Schritte
description: Mion mit Docker Compose bereitstellen und die wichtigsten Umgebungsvariablen setzen.
section: Guide
order: 2
---

Mion stellt Multi-Arch-Docker-Images (`linux/amd64` und `linux/arm64`) für Server, Apple Silicon Macs und Raspberry Pi 5 bereit.

## Schnellstart mit Docker

Starte das vorgefertigte Image direkt:

```bash
docker run -d --name mion -p 8000:8000 \
  -v mion-db:/app/data/db -v mion-media:/app/data/media \
  ghcr.io/rmc8/mion:latest
```

Öffne `http://localhost:8000` und erstelle das erste Admin-Konto. `APP_KEY` wird beim ersten Start automatisch generiert und unter `/app/data/db/app_key` gespeichert; mit `-e APP_KEY=base64:...` gibst du einen eigenen Schlüssel an. Den Host-Port änderst du mit `-p <port>:8000` oder über `MION_PORT` in `.env`.

### Aus dem Quellcode bauen

```bash
git clone https://github.com/rmc8/Mion.git
cd Mion
docker compose up --build
```

## Wichtige Umgebungsvariablen

- `APP_KEY`: Zufälliger 32-Byte-Schlüssel im Format `base64:...`. Wird bei fehlender Angabe automatisch generiert und unter `<DATA_DIR>/db/app_key` gespeichert.
- `TZ`: Zeitzone (z. B. `UTC` oder `Asia/Tokyo`).

## Speicherberechtigungen

Bei Bind-Mounts für Datenbank und Medien sicherstellen, dass UID/GID `1000:1000` Schreibrechte besitzt.

## Hintergrund-Wartung

`mion-server` enthält einen integrierten Wartungs-Scheduler (`POLL_INTERVAL_SECONDS`, mindestens `60` Sekunden). RSS-Updates, automatische Downloads und Bereinigung laufen ohne externen Cronjob.
