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
- Riscaricamento yt-dlp dei media YouTube datati e aggiornamento SponsorBlock (`YTDLP_REDOWNLOAD_DAYS`), più nuovi tentativi (`YTDLP_RETRY_MAX`) con un webhook riepilogativo degli errori per ciclo

Gli aggiornamenti RSS usano intervalli adattivi per podcast (`podcasts.fetch_interval_seconds`, 1–24 ore in base alla cadenza recente di pubblicazione). Lo scheduler salta i feed con `next_fetch_at` nel futuro e aprire la pagina di un podcast aggiorna i feed recuperati da più di un'ora (`refreshing` nella risposta).

Non è richiesto alcun cron job esterno.

## Database e migrazioni

- Backend predefinito: SQLite in modalità WAL (`/app/data/db/mion.sqlite`).
- Feature flag facoltativo: `postgres` per distribuzioni PostgreSQL.
- Gli entrypoint Docker eseguono automaticamente le migrazioni in sospeso prima di avviare il server.
- v0.2.1 aggiunge `api_keys.expires_at` (`0001_01_01_000047`).
- v0.2.0 aggiunge `download_events`, `episode_skip_segments` e `skip_segment_reports` (`0001_01_01_000040`), `episode_summaries` (`0001_01_01_000041`), colonne filtri feed sui podcast (`0001_01_01_000042`), `stash_items` (`0001_01_01_000043`), `podcasts.youtube_single_video_id` (`0001_01_01_000044`), tabelle di sync gPodder e `progress_update_receipts` (`0001_01_01_000045`), e `pairing_codes` con scope delle chiavi API (`0001_01_01_000046`).
- v0.1.14 aggiunge `push_preferences` e `push_notifications` (`0001_01_01_000039`).
- v0.1.13 aggiunge `listening_events.client_event_id` (`0001_01_01_000037`) e le tabelle `password_reset_tokens` e `passkey_credentials` (`0001_01_01_000038`).
- v0.1.11 aggiunge un `users.oidc_sub` univoco (`0001_01_01_000035`) e `podcasts.fetch_interval_seconds` (`0001_01_01_000036`); gli account OIDC esistenti senza `oidc_sub` non vengono associati per email.
- Nota sul downgrade: la migrazione `0001_01_01_000033` di v0.1.10 unisce `abs_bookmarks` in `episode_bookmarks` ed elimina la tabella legacy. Se dopo l’aggiornamento esegui il downgrade a v0.1.9 o precedenti, gli endpoint dei segnalibri di Audiobookshelf smettono di funzionare.

## Monitoraggio e stato funzionalità

`GET /metrics` espone metriche Prometheus su stato dell’istanza, sincronizzazione podcast/YouTube, spazio media e dimensione del DB. Gli amministratori possono interrogare `GET /api/v1/system/features` o la scheda stato nelle Impostazioni.

## Backup

Mion scrive uno snapshot SQLite coerente al giorno con `VACUUM INTO` e conserva i 7 più recenti in `<DB directory>/backups/mion-YYYYMMDD.sqlite`. Puoi anche scaricare uno snapshot dall’API di amministrazione (`GET /api/v1/system/backup`) o copiare il database con il container fermo. Salva separatamente la directory dei media e `server_settings.json`.

Ripristina un backup su un server in esecuzione con l’endpoint solo per amministratori `POST /api/v1/system/backup/restore`, inviando il file SQLite grezzo come corpo della richiesta. Mion valida l’intestazione SQLite, esegue `PRAGMA integrity_check`, verifica le tabelle richieste inclusa la migrazione attuale di sync mobile, salva uno snapshot del database corrente in `<DB directory>/backups/pre-restore-*.sqlite`, sposta i file WAL/SHM con il database vecchio, inserisce l’upload e riapre le connessioni. Resta supportato anche il ripristino offline sostituendo `mion.sqlite` con il container fermo. L’endpoint di ripristino accetta file fino al limite documentato di 512 MB, applica le migrazioni in sospeso al database inserito dopo lo scambio e ripristina lo stato precedente se una migrazione fallisce.

## Reverse proxy e header Host

Quando usi Mion dietro un reverse proxy interno (ad esempio da un altro container), assicurati che l’header `Host` corrisponda al dominio configurato se richiesto dalla tua distribuzione e inoltra correttamente le richieste `/api/v1/...`. Se `PROXY_AUTH_ENABLED=true`, esponi Mion solo tramite un reverse proxy affidabile che sovrascrive o rimuove l’header di identità configurato e blocca l’accesso diretto dei client.

## Risoluzione dei problemi

- **Avviso `APP_KEY` mancante**: Se non impostata, Mion genera e salva un `APP_KEY` in `<DATA_DIR>/db/app_key`. Imposta una chiave fissa di 32 byte codificata in base64 e conservala se devi controllare la cifratura di sessioni e segreti.
- **Errori di permessi dei bind mount**: Assicurati che le directory montate dall’host siano scrivibili da UID/GID `1000:1000`.
- **Qdrant/Ollama interno non raggiungibile**: Imposta `ALLOW_PRIVATE_URLS=true` quando punti a endpoint loopback o LAN.
- **Errori di riproduzione**: Impostazioni → Diagnostica mostra versione del server, informazioni del client ed errori recenti di API, riproduzione e finestra, con un'azione per copiare la diagnostica. La finestra di errore di riproduzione classifica errori di contenuto misto, redirect/CORS/Referer, rete e decodifica e offre riprova, scarica e riproduci, oppure apri in un lettore esterno.
- **Scorciatoie da tastiera**: Premi `?` (o il pulsante tastiera nell'intestazione) per le scorciatoie di riproduzione, salto, segnalibro (`B`), ricerca (`/`) e aiuto.
