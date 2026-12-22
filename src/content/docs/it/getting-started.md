---
title: Guida introduttiva
description: Distribuisci Mion con Docker Compose e configura le variabili d’ambiente richieste.
section: Guide
order: 2
---

Mion fornisce immagini Docker multi-arch (`linux/amd64` e `linux/arm64`) per server, Mac Apple Silicon e Raspberry Pi 5.

## Avvio rapido con Docker Compose

```bash
git clone https://github.com/rmc8/Mion.git
cd Mion
docker compose up --build
```

## Variabili d’ambiente richieste

- `APP_KEY`: Chiave casuale da 32 byte nel formato `base64:...`.
- `TZ`: Fuso orario (ad esempio `UTC` o `Asia/Tokyo`).

## Permessi dello storage

Se utilizzi bind mount per database e file multimediali, assicurati che UID/GID `1000:1000` abbiano permessi di scrittura.

## Manutenzione integrata

`mion-server` include uno scheduler periodico (`POLL_INTERVAL_SECONDS`, minimo `60` secondi) che esegue aggiornamenti RSS, download automatici e pulizia senza cron esterni.
