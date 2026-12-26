---
title: Integrazioni
description: Collega Mion a client gPodder, agenti IA MCP, Mopidy, strumenti OpenAPI e webhook.
section: Guide
order: 4
---

Mion espone diverse interfacce standard per ascoltare, automatizzare e interrogare la tua libreria dall’esterno dell’interfaccia web.

## gPodder API v2

Sincronizza abbonamenti, posizioni di riproduzione, dispositivi, impostazioni, preferiti, capitoli, liste e aggiornamenti combinati dei dispositivi con client podcast compatibili gPodder (come AntennaPod e Kasts). Gli endpoint di autenticazione Basic sono soggetti a rate limit con equalizzazione dei tempi per gli account sconosciuti. I preferiti si rimuovono in modo idempotente con `DELETE /api/2/favorites/{username}`, i dispositivi riportano `last_sync_at` e i client Nextcloud gPodder Sync possono usare gli alias sotto `/index.php/apps/gpoddersync/...`.

## Server MCP integrato

Mion include un endpoint server Model Context Protocol (MCP) integrato. Usando una chiave API personale, i client IA possono:

- Elencare podcast, episodi, playlist e la coda di riproduzione
- Cercare nelle trascrizioni ed eseguire ricerche semantiche
- Consultare le statistiche di ascolto e gestire coda/preferiti
- Gestire segnalibri degli episodi, playlist (`update_playlist`, `reorder_playlist`), playlist intelligenti (`list_smart_playlists`, `update_smart_playlist`, `delete_smart_playlist`), stato di riproduzione e archiviazione della inbox
- Gestire gli host seguiti (`list_hosts`, `list_host_suggestions`, `follow_host`, `unfollow_host`), forzare l'aggiornamento dei feed con `refresh_podcast` (`force`) e leggere `persons` di Podcasting 2.0 da `list_podcasts` e `get_episode`

## Plugin Mopidy (`mopidy-mion/`)

Sfoglia podcast, coda, playlist e ricerca nella libreria di Mion direttamente da Mopidy. Ogni traccia risolve un nuovo URL di stream del player tramite `GET /api/v1/episodes/{id}/stream-url`.

## API compatibile con Audiobookshelf

Punta i client compatibili Audiobookshelf a `https://<host>/abs`. Sono disponibili login (inclusi codici TOTP MFA), librerie, scaffali personalizzati, elementi, ricerca, copertine, download/riproduzione con supporto Range, progressi, segnalibri, raccolte, CRUD delle playlist, elenco/dettagli delle serie e upload. Gli endpoint dei segnalibri condividono `episode_bookmarks` con i segnalibri nativi di Mion.

## Specifica OpenAPI

Una specifica OpenAPI è inclusa nel backend (`backend/openapi.json`) per creare script, client o dashboard personalizzati su `/api/v1/...`. L’interfaccia web usa un client tipizzato `openapi-fetch` generato da questa specifica, e `pnpm openapi:check` verifica che ogni route del backend sia documentata.

## Link pubblici per la condivisione

`POST /api/v1/episodes/{id}/shares` crea un link pubblico su `/share/{token}`. I link non scadono per impostazione predefinita; specifica `expires_in_seconds` (da 60 a 2592000) per impostare una scadenza. I metadati pubblici restituiscono `expires_at: null` per i link senza scadenza.

## Segnalibri degli episodi

`GET /api/v1/bookmarks` elenca i segnalibri di tutti gli episodi. `/api/v1/episodes/{id}/bookmarks` supporta elenco, creazione, modifica delle note ed eliminazione dei segnalibri di un episodio. `POST /api/v1/bookmarks/import` importa i segnalibri dal JSON esportato nella pagina `/bookmarks`, abbinando gli episodi per GUID o ID.

## Tendenze Podcast Index

Con le credenziali Podcast Index configurate, `GET /api/v1/podcasts/podcastindex/trending` restituisce i podcast di tendenza; `lang`, `cat` e `limit` sono facoltativi. Scopri include una scheda Tendenze.

## Upgrade dei feed a HTTPS

`GET /api/v1/podcasts/https-upgrades` elenca i feed HTTP sottoscritti la cui variante HTTPS serve un feed valido (i risultati sono memorizzati per un giorno). `POST /api/v1/podcasts/{id}/upgrade-url` passa un podcast a quell'URL. Le anteprime di Scopri includono suggerimenti `https_url` e l'elenco Podcast offre l'azione di passaggio a HTTPS.

## Passaggio a un lettore esterno

`POST /api/v1/episodes/{id}/external-url` restituisce un URL firmato del media valido per un'ora. `GET /api/v1/external/media/{episode_id}?token=...` trasmette l'episodio con supporto Range senza chiave API; il token è limitato all'utente e all'episodio. Menu e pagine degli episodi offrono «Apri in un lettore esterno». Gli episodi YouTube sono esclusi.

## Associazione mobile (MionMobile)

La creazione di una chiave API nelle Impostazioni mostra l'URL del server e un codice QR che codifica `mion://pair?url=...&api_key=...` per la scansione da parte di MionMobile. L'URL del server usa l'origine corrente e `BASE_PATH`.

La versione 0.2.0 aggiunge codici di associazione monouso: `POST /api/v1/pairing/codes` emette un codice monouso valido 10 minuti (mostrato accanto alla chiave diretta per le versioni precedenti di MionMobile), e `POST /api/v1/pairing/exchange`, senza autenticazione e con rate limit, lo scambia con una chiave API con scope `mobile`. `POST /api/v1/api-keys` accetta uno `scope` esplicito (`full` o `mobile`); le chiavi con scope `mobile` agiscono come utenti normali anche per account admin o manager e non possono gestire chiavi API. Ruota le chiavi con `POST /api/v1/auth/api-key/rotate` (chiave corrente) o `POST /api/v1/api-keys/{id}/rotate`. `GET /api/v1/version` restituisce `api_version` e `capabilities` così i client non devono analizzare stringhe di versione. Le chiavi API possono impostare una durata con `expires_in_days` (1–3650; `0` o omesso = illimitato); la lista include `expires_at`, le chiavi scadute vengono rifiutate in API, feed scaricati e autenticazione gPodder, la rotazione conserva la scadenza residua e le chiavi revocate scompaiono da `GET /api/v1/api-keys` dopo 24 ore. L'accesso OIDC ruota la chiave `SSO: <provider>` esistente invece di crearne una nuova ogni volta.

## API di sincronizzazione bidirezionale

MionMobile e altri client possono usare `GET /api/v1/listening-events`, `POST /api/v1/listening-events` (con deduplicazione `client_event_id`) e `GET /api/v1/progress` (con `server_time_ms` per compensare lo scarto dell’orologio). Gli aggiornamenti dei progressi accettano una chiave di idempotenza tramite `update_id` (alias `id`, `client_event_id`) e restituiscono il risultato salvato con `duplicate: true` ai tentativi successivi. `GET /api/v1/sync/events` trasmette eventi SSE con ID evento e riproduce gli eventi persi da un buffer in memoria quando si riconnette con `Last-Event-ID` o `?last_event_id=`. I timestamp dei progressi inviati in secondi dalle vecchie versioni mobili vengono normalizzati in millisecondi.

I feed RSS scaricati supportano i filtri `?podcast_id=` e `?tag_id=` oltre all’endpoint token.

## Proxy media, transcodifica ed elaborazione

`/media/episodes/{id}` fa da proxy per gli episodi non scaricati con passthrough `Range` / `HEAD` / `If-Range`, filtro SSRF/DNS, validazione dei redirect, timeout e `MEDIA_PROXY_REFERER` opzionale; `MEDIA_PROXY_ENABLED=false` ripristina il vecchio redirect 302. Con `AUDIO_TRANSCODE_ENABLED=true`, `?quality=smooth|standard|high` e `?pos=` attivano transcodifiche ffmpeg in cache (`transcode/<episode_id>/...`), e `GET /api/v1/media/capabilities` ne segnala la disponibilità. Il player web instrada tutti gli episodi in streaming tramite `/media/episodes/{id}` così proxy e Voice Boost funzionano senza restrizioni cross-origin.

L’elaborazione per podcast si configura con `PATCH /api/v1/podcasts/{id}/processing` (`processing_mode`, `processed_feed_only`, `skip_segments_enabled` e filtri `include_title_regex` / `include_description_regex` / `min_age_days` / `max_age_days`). I segmenti di salto appresi si gestiscono con `POST /api/v1/episodes/{id}/skip-segments/detect`, `POST /api/v1/episodes/{id}/skip-segments/{segment_id}/report` (disattivato da due utenti distinti o un admin) e `GET /api/v1/episodes/{id}/skip-segments`, che unisce capitoli, SponsorBlock e segmenti appresi. `GET` / `POST /api/v1/episodes/{id}/summary` restituisce riepiloghi estrattivi o LLM degli episodi. `POST /api/v1/episodes/{id}/cut` genera un MP3 senza pubblicità in cache dai segmenti di salto attivi.

## Sorgenti yt-dlp, Apple Podcasts e stash

Con `YTDLP_ENABLED=true`, gli episodi YouTube vengono scaricati come audio, gli URL YouTube a video singolo creano abbonamenti di un episodio, `POST /api/v1/podcasts/{id}/youtube/backfill?limit=` aggiunge video precedenti di canale o playlist, e gli URL dei canali Twitch e Dailymotion vengono normalizzati in sorgenti yt-dlp `/videos`. Gli URL degli show Apple Podcasts (`podcasts.apple.com/.../id...`) si risolvono tramite la ricerca iTunes con `ITUNES_API_URL`. Stash («ascolta più tardi») usa `stash_items` e gli endpoint CRUD/retry `/api/v1/stash`, supporta URL audio diretti o pagine yt-dlp e appare nei feed personali scaricati.

## Job di download e analisi

`POST /api/v1/jobs/{id}/cancel` annulla un job di download in corso, `DELETE /api/v1/jobs` cancella i job completati, e gli aggiornamenti vengono pubblicati come eventi `jobs` sul flusso SSE. `download_events` registra download completati e falliti, e `GET /api/v1/stats/downloads` aggrega per giorno, podcast, client e feed; la pagina Statistiche mostra la cronologia dei download.

## Webhook

Configura i webhook in uscita nelle impostazioni per eventi come nuovi episodi, errori di feed o `download_failed`, con pulsante di test, firma HMAC-SHA256 (`X-Mion-Timestamp` / `X-Mion-Signature`), `webhook_payload_template` personalizzato e invio multi-destinazione `apprise_urls`.
