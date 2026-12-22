---
title: Erste Schritte
description: Mion mit Docker Compose bereitstellen und die wichtigsten Umgebungsvariablen setzen.
section: Guide
order: 2
---

Mion stellt Multi-Arch-Docker-Images (`linux/amd64` und `linux/arm64`) für Server, Apple Silicon Macs und Raspberry Pi 5 bereit.

## Schnellstart mit Docker Compose

```bash
git clone https://github.com/rmc8/Mion.git
cd Mion
docker compose up --build
```

## Erforderliche Umgebungsvariablen

- `APP_KEY`: Zufälliger 32-Byte-Schlüssel im Format `base64:...`.
- `TZ`: Zeitzone (z. B. `UTC` oder `Asia/Tokyo`).

## Speicherberechtigungen

Bei Bind-Mounts für Datenbank und Medien sicherstellen, dass UID/GID `1000:1000` Schreibrechte besitzt.

## Hintergrund-Wartung

`mion-server` enthält einen integrierten Wartungs-Scheduler (`POLL_INTERVAL_SECONDS`, mindestens `60` Sekunden). RSS-Updates, automatische Downloads und Bereinigung laufen ohne externen Cronjob.
