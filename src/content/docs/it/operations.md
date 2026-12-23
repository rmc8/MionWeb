---
title: Operazioni
description: Scheduler di manutenzione, migrazioni del database, backup, note di sicurezza e risoluzione dei problemi.
section: Operations
order: 5
---

Mion è progettato per richiedere poca manutenzione quando è self-hosted in Docker. Entrambe le immagini di runtime definiscono un `HEALTHCHECK` che interroga `/up` ogni 30 secondi.

## Scheduler di manutenzione integrato

`mion-server` esegue la manutenzione periodica all’interno del processo principale (`POLL_INTERVAL_SECONDS`, minimo `60` secondi). Si occupa di:

- Aggiornamenti dei feed RSS
- Download automatici degli episodi
- Accodamento automatico dei nuovi episodi in base all’impostazione di auto-accodamento di ciascun podcast
- Notifiche push per i nuovi episodi a chi è iscritto e agli host seguiti
- Politiche di pulizia dello storage

Non è richiesto alcun cron job esterno.

## Database e migrazioni

- Backend predefinito: SQLite in modalità WAL (`/app/data/db/mion.sqlite`).
- Feature flag facoltativo: `postgres` per distribuzioni PostgreSQL.
- Gli entrypoint Docker eseguono automaticamente le migrazioni in sospeso prima di avviare il server.
- Nota sul downgrade: la migrazione `0001_01_01_000033` di v0.1.10 unisce `abs_bookmarks` in `episode_bookmarks` ed elimina la tabella legacy. Se dopo l’aggiornamento esegui il downgrade a v0.1.9 o precedenti, gli endpoint dei segnalibri di Audiobookshelf smettono di funzionare.

## Backup

Mion scrive uno snapshot SQLite coerente al giorno con `VACUUM INTO` e conserva i 7 più recenti in `<DB directory>/backups/mion-YYYYMMDD.sqlite`. Puoi anche scaricare uno snapshot dall’API di amministrazione (`GET /api/v1/system/backup`) o copiare il database con il container fermo. Salva separatamente la directory dei media e `server_settings.json`.

## Reverse proxy e header Host

Quando usi Mion dietro un reverse proxy interno (ad esempio da un altro container), assicurati che l’header `Host` corrisponda al dominio configurato se richiesto dalla tua distribuzione e inoltra correttamente le richieste `/api/v1/...`. Se `PROXY_AUTH_ENABLED=true`, esponi Mion solo tramite un reverse proxy affidabile che sovrascrive o rimuove l’header di identità configurato e blocca l’accesso diretto dei client.

## Risoluzione dei problemi

- **Avviso `APP_KEY` mancante**: Imposta `APP_KEY` su una chiave casuale di 32 byte codificata in base64 prima di esporre il server.
- **Errori di permessi dei bind mount**: Assicurati che le directory montate dall’host siano scrivibili da UID/GID `1000:1000`.
- **Qdrant/Ollama interno non raggiungibile**: Imposta `ALLOW_PRIVATE_URLS=true` quando punti a endpoint loopback o LAN.
