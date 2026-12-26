---
title: Guida introduttiva
description: Distribuisci Mion con Docker Compose e configura le variabili d’ambiente richieste.
section: Guide
order: 2
---

Mion fornisce immagini Docker multi-arch (`linux/amd64` e `linux/arm64`) per server, Mac Apple Silicon e Raspberry Pi 5.

## Avvio rapido con Docker

Avvia direttamente l’immagine precompilata:

```bash
docker run -d --name mion -p 8000:8000 \
  -v mion-db:/app/data/db -v mion-media:/app/data/media \
  ghcr.io/rmc8/mion:latest
```

Apri `http://localhost:8000` e crea il primo account amministratore. `APP_KEY` viene generata automaticamente al primo avvio e salvata in `/app/data/db/app_key`; passa `-e APP_KEY=base64:...` per usare una chiave tua. Per cambiare la porta host usa `-p <port>:8000` o imposta `MION_PORT` in `.env`.

### Compilazione dal sorgente

```bash
git clone https://github.com/rmc8/Mion.git
cd Mion
docker compose up --build
```

## Variabili d’ambiente principali

- `APP_KEY`: Chiave casuale da 32 byte nel formato `base64:...`. Se non impostata viene generata automaticamente e salvata in `<DATA_DIR>/db/app_key`.
- `TZ`: Fuso orario (ad esempio `UTC` o `Asia/Tokyo`).

## Permessi dello storage

Se utilizzi bind mount per database e file multimediali, assicurati che UID/GID `1000:1000` abbiano permessi di scrittura.

## Manutenzione integrata

`mion-server` include uno scheduler periodico (`POLL_INTERVAL_SECONDS`, minimo `60` secondi) che esegue aggiornamenti RSS, download automatici e pulizia senza cron esterni.
